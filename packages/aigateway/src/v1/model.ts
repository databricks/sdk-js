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

/**
 * Controls which fields are populated on each McpService in the response.
 * The server uses `BASIC` when `view` is unset. Callers needing the full
 * configuration must request it explicitly with `view = FULL`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListMcpServicesRequest_View = {
  /** Server treats as BASIC. */
  VIEW_UNSPECIFIED: 'VIEW_UNSPECIFIED',
  /**
   * All fields populated, including the fully resolved `config`
   * (connection details) and rate-limit principal names.
   */
  FULL: 'FULL',
  /**
   * Basic resource metadata and selected configuration fields. Source
   * connection details and rate-limit principal names are unset.
   */
  BASIC: 'BASIC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ListMcpServicesRequest_View =
  | (typeof ListMcpServicesRequest_View)[keyof typeof ListMcpServicesRequest_View]
  | (string & {});

/**
 * Controls which fields are populated on each ModelProviderService in the
 * response. The server uses `BASIC` when `view` is unset. Callers needing the
 * full configuration must request it explicitly with `view = FULL`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListModelProviderServicesRequest_View = {
  /** Server treats as BASIC. */
  VIEW_UNSPECIFIED: 'VIEW_UNSPECIFIED',
  /**
   * All fields populated, including resolved service-credential and
   * inference-table details and rate-limit principal names.
   */
  FULL: 'FULL',
  /**
   * Basic resource metadata and selected configuration fields.
   * Service-credential and inference-table details and rate-limit principal
   * names are unset. Custom provider base URLs may be omitted; use FULL or Get
   * for the current endpoint.
   */
  BASIC: 'BASIC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ListModelProviderServicesRequest_View =
  | (typeof ListModelProviderServicesRequest_View)[keyof typeof ListModelProviderServicesRequest_View]
  | (string & {});

/**
 * Controls which fields are populated on each ModelService in the response.
 * The server uses `BASIC` when `view` is unset. Callers needing the full
 * configuration must request it explicitly with `view = FULL`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListModelServicesRequest_View = {
  /** Server treats as BASIC. */
  VIEW_UNSPECIFIED: 'VIEW_UNSPECIFIED',
  /**
   * All fields populated, including the fully resolved `config`
   * (destinations and inference-table details) and rate-limit principal
   * names.
   */
  FULL: 'FULL',
  /**
   * Basic resource metadata and selected configuration fields. Destinations
   * and inference-table details are unset.
   */
  BASIC: 'BASIC',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ListModelServicesRequest_View =
  | (typeof ListModelServicesRequest_View)[keyof typeof ListModelServicesRequest_View]
  | (string & {});

/** External LLM provider for an EXTERNAL_FOUNDATION_MODEL destination. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ModelProviderServiceConfig_ExternalModelProviderType = {
  /** OpenAI (api.openai.com). Auth via API key. */
  EXTERNAL_MODEL_PROVIDER_TYPE_OPENAI: 'EXTERNAL_MODEL_PROVIDER_TYPE_OPENAI',
  /**
   * Azure OpenAI Service. Authentication uses an API key, an Entra ID service
   * principal, or a Unity Catalog service credential.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_AZURE_OPENAI:
    'EXTERNAL_MODEL_PROVIDER_TYPE_AZURE_OPENAI',
  /**
   * Anthropic (api.anthropic.com). Authentication uses an API key or the
   * caller's relayed OAuth token.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_ANTHROPIC:
    'EXTERNAL_MODEL_PROVIDER_TYPE_ANTHROPIC',
  /**
   * Amazon Bedrock. Authentication uses an AWS access-key pair or a Unity
   * Catalog service credential.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_AMAZON_BEDROCK:
    'EXTERNAL_MODEL_PROVIDER_TYPE_AMAZON_BEDROCK',
  /**
   * Custom OpenAI-compatible provider (any endpoint that speaks the OpenAI HTTP API).
   * Configured by `base_url` + API key.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_CUSTOM: 'EXTERNAL_MODEL_PROVIDER_TYPE_CUSTOM',
  /**
   * Microsoft Foundry. Configure a Foundry endpoint URL and authentication
   * credentials.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_MICROSOFT_FOUNDRY:
    'EXTERNAL_MODEL_PROVIDER_TYPE_MICROSOFT_FOUNDRY',
  /** Google Gemini Enterprise. Auth via API key. */
  EXTERNAL_MODEL_PROVIDER_TYPE_GEMINI_ENTERPRISE:
    'EXTERNAL_MODEL_PROVIDER_TYPE_GEMINI_ENTERPRISE',
  /**
   * Amazon Bedrock Mantle. Uses OpenAI-compatible APIs or the Anthropic
   * Messages API for Claude instead of the standard Bedrock Runtime API.
   * Authentication uses an AWS access-key pair or a Unity Catalog service
   * credential. Configure the region and credentials in `bedrock_mantle`.
   */
  EXTERNAL_MODEL_PROVIDER_TYPE_BEDROCK_MANTLE:
    'EXTERNAL_MODEL_PROVIDER_TYPE_BEDROCK_MANTLE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ModelProviderServiceConfig_ExternalModelProviderType =
  | (typeof ModelProviderServiceConfig_ExternalModelProviderType)[keyof typeof ModelProviderServiceConfig_ExternalModelProviderType]
  | (string & {});

/** Backing-model category for a model service destination. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ModelServiceConfig_DestinationConfig_DestinationType = {
  /** A <Databricks> foundation model billed per token. */
  DESTINATION_TYPE_PAY_PER_TOKEN_FOUNDATION_MODEL:
    'DESTINATION_TYPE_PAY_PER_TOKEN_FOUNDATION_MODEL',
  /** A <Databricks> foundation model with provisioned throughput. */
  DESTINATION_TYPE_PROVISIONED_THROUGHPUT_FOUNDATION_MODEL:
    'DESTINATION_TYPE_PROVISIONED_THROUGHPUT_FOUNDATION_MODEL',
  /** An external LLM provider (OpenAI, Anthropic, Azure OpenAI, Bedrock, ...). */
  DESTINATION_TYPE_EXTERNAL_FOUNDATION_MODEL:
    'DESTINATION_TYPE_EXTERNAL_FOUNDATION_MODEL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ModelServiceConfig_DestinationConfig_DestinationType =
  | (typeof ModelServiceConfig_DestinationConfig_DestinationType)[keyof typeof ModelServiceConfig_DestinationConfig_DestinationType]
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

/** Scope key for a rate limit. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RateLimit_RateLimitKey = {
  /** Rate limit applies to a specific user (matched on `principal`). */
  RATE_LIMIT_KEY_USER: 'RATE_LIMIT_KEY_USER',
  /**
   * Rate limit applies to direct members of a group (matched on `principal`), and to callers
   * assuming the group directly or assuming a group that is a direct member of it (via role
   * switching). Membership is not transitive, and a user assuming a role outside the group is
   * not bound by it.
   */
  RATE_LIMIT_KEY_USER_GROUP: 'RATE_LIMIT_KEY_USER_GROUP',
  /** Rate limit applies to a specific service principal (matched on `principal`). */
  RATE_LIMIT_KEY_SERVICE_PRINCIPAL: 'RATE_LIMIT_KEY_SERVICE_PRINCIPAL',
  /**
   * Rate limit applies to the parent service (ModelService or McpService) as a
   * whole, across all callers. Domain-neutral so the same enum can scope a
   * service-wide quota on either securable.
   */
  RATE_LIMIT_KEY_SERVICE: 'RATE_LIMIT_KEY_SERVICE',
  /** Default per-user rate limit applied when no more-specific rule matches. */
  RATE_LIMIT_KEY_USER_DEFAULT: 'RATE_LIMIT_KEY_USER_DEFAULT',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RateLimit_RateLimitKey =
  | (typeof RateLimit_RateLimitKey)[keyof typeof RateLimit_RateLimitKey]
  | (string & {});

/** Renewal period for a rate limit. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RateLimit_RateLimitRenewalPeriod = {
  /** Rate limit counters reset every minute. */
  RATE_LIMIT_RENEWAL_PERIOD_MINUTE: 'RATE_LIMIT_RENEWAL_PERIOD_MINUTE',
  /** Rate limit counters reset every hour. */
  RATE_LIMIT_RENEWAL_PERIOD_HOUR: 'RATE_LIMIT_RENEWAL_PERIOD_HOUR',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type RateLimit_RateLimitRenewalPeriod =
  | (typeof RateLimit_RateLimitRenewalPeriod)[keyof typeof RateLimit_RateLimitRenewalPeriod]
  | (string & {});

/** Request to create a new MCP service. */
export interface CreateMcpServiceRequest {
  /**
   * Name of the parent schema.
   * Format: `schemas/{catalog}.{schema}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Name of the MCP service within the parent schema. The name must not
   * contain periods, spaces, forward slashes, percent signs, or control characters,
   * and it is stored in lowercase.
   */
  mcpServiceId?: string | undefined;
  /**
   * The MCP service to create. Do not set `name`; the server derives it from
   * `parent` and `mcp_service_id`. `source_connection` is required.
   */
  mcpService?: McpService | undefined;
}

/**
 * Request to log the caller in to an MCP service: create their user credential, or
 * re-authenticate it if one already exists.
 */
export interface CreateMcpServiceUserMappedCredentialRequest {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   */
  name?: string | undefined;
  login?: McpServiceUserMappedCredentialLogin | undefined;
}

/** Request to create a new model provider service. */
export interface CreateModelProviderServiceRequest {
  /**
   * Name of the parent schema.
   * Format: `schemas/{catalog}.{schema}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Name of the model provider service within the parent schema. The name must
   * not contain periods, spaces, forward slashes, percent signs, or control
   * characters, must not end in `_DO_NOT_MODIFY`, and must not exceed 241
   * characters. It is stored in lowercase.
   */
  modelProviderServiceId?: string | undefined;
  /**
   * The model provider service to create. Do not set `name`; the server derives
   * it from `parent` and `model_provider_service_id`.
   */
  modelProviderService?: ModelProviderService | undefined;
}

/** Request to create a new model service. */
export interface CreateModelServiceRequest {
  /**
   * Name of the parent schema.
   * Format: `schemas/{catalog}.{schema}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Name of the model service within the parent schema. The name must not
   * contain periods, spaces, forward slashes, percent signs, or control characters,
   * and it is stored in lowercase.
   */
  modelServiceId?: string | undefined;
  /**
   * The model service to create. Do not set `name`; the server derives it from
   * `parent` and `model_service_id`.
   */
  modelService?: ModelService | undefined;
}

/** Request to create a new skill. */
export interface CreateSkillRequest {
  /**
   * Name of the parent schema.
   * Format: `schemas/{catalog}.{schema}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Name of the skill within the parent schema. The name must not contain
   * periods, spaces, forward slashes, percent signs, or control characters, and
   * it is stored in lowercase. It is independent of the bundle name read from
   * SKILL.md.
   */
  skillId?: string | undefined;
  /**
   * The skill to create. `comment` is the only accepted client input and may be
   * omitted. CreateSkill rejects `owner`; use UpdateSkill with `owner` in the
   * `update_mask` to transfer ownership. Do not set `name`; the server derives it
   * from `parent` and `skill_id`.
   */
  skill?: Skill | undefined;
}

/** Request to delete an MCP service. */
export interface DeleteMcpServiceRequest {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * delete succeeds only if the resource has not changed. Leave unset for an
   * unconditional delete. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/** Request to revoke (delete) the caller's user credential for an MCP service. */
export interface DeleteMcpServiceUserMappedCredentialRequest {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   */
  name?: string | undefined;
}

/**
 * Delete returns no resource; a dedicated (empty) response keeps the revoke RPC's shape owned
 * here rather than google.protobuf.Empty.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteMcpServiceUserMappedCredentialResponse {}

/** Request to delete a model provider service. */
export interface DeleteModelProviderServiceRequest {
  /**
   * Resource name of the model provider service.
   * Format: `model-provider-services/{catalog}.{schema}.{model_provider_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * delete succeeds only if the resource has not changed. Leave unset for an
   * unconditional delete. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/** Request to delete a model service. */
export interface DeleteModelServiceRequest {
  /**
   * Resource name of the model service.
   * Format: `model-services/{catalog}.{schema}.{model_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * delete succeeds only if the resource has not changed. Leave unset for an
   * unconditional delete. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/** Request to delete a skill. */
export interface DeleteSkillRequest {
  /**
   * Full resource name of the skill.
   * Format: `skills/{catalog}.{schema}.{skill}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * delete succeeds only if the resource has not changed. Leave unset for an
   * unconditional delete. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/** Request to finalize a skill. */
export interface FinalizeSkillRequest {
  /**
   * Full resource name of the skill.
   * Format: `skills/{catalog}.{schema}.{skill}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
}

/** Request to get an MCP service. */
export interface GetMcpServiceRequest {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
}

/** Request to get the caller's user credential for an MCP service. */
export interface GetMcpServiceUserMappedCredentialRequest {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   */
  name?: string | undefined;
}

/** Request to get a model provider service. */
export interface GetModelProviderServiceRequest {
  /**
   * Resource name of the model provider service.
   * Format: `model-provider-services/{catalog}.{schema}.{model_provider_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
}

/** Request to get a model service. */
export interface GetModelServiceRequest {
  /**
   * Resource name of the model service.
   * Format: `model-services/{catalog}.{schema}.{model_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
}

/** Request to get a skill. */
export interface GetSkillRequest {
  /**
   * Full resource name of the skill.
   * Format: `skills/{catalog}.{schema}.{skill}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  name?: string | undefined;
}

/**
 * Configuration for logging request and response payloads to a Unity Catalog
 * inference table. When this configuration is present, payload logging is
 * enabled by default.
 */
export interface InferenceTableConfig {
  /**
   * Parent Unity Catalog schema where the inference table is created, in the
   * form `schemas/{catalog}.{schema}`. Required when configuring an inference
   * table. After the inference table is created, this field cannot be changed.
   */
  parent?: string | undefined;
  /**
   * Prefix used to form the inference table's registered name. AI Gateway
   * appends `_payload`; for example, `table_name_prefix = "orders"` creates
   * `orders_payload`. If unset, the prefix defaults to the service name. Read
   * `table` from the response for the resulting resource name. After the
   * inference table is created, this field cannot be changed.
   */
  tableNamePrefix?: string | undefined;
  /**
   * Whether payload logging is disabled. Logging is enabled by default. Set
   * this to `true` to pause logging without deleting the inference table or its
   * configuration. `parent` remains required when logging is disabled.
   */
  disabled?: boolean | undefined;
  /**
   * Resource name of the Unity Catalog table that receives the payload logs.
   * Format: `tables/{catalog}.{schema}.{table}`.
   */
  table?: string | undefined;
  /**
   * Whether the referenced inference table has been deleted. The configuration
   * remains visible so you can identify the broken dependency. Payload logging
   * cannot continue until the table is restored or the configuration is updated.
   */
  isDeleted?: boolean | undefined;
}

/** Request to list MCP services. */
export interface ListMcpServicesRequest {
  /**
   * Parent schema to list within, in the form
   * `schemas/{catalog}.{schema}`. Required. Each `{...}` component is capped at
   * 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Maximum number of MCP services to return. Defaults to 200 when unset or 0;
   * the maximum is 1000 for `view = BASIC` and 200 for `view = FULL`. Use
   * `page_token` to retrieve additional pages.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token from the previous response. */
  pageToken?: string | undefined;
  /**
   * Fields to return for each service. `FULL` includes source-connection
   * details and rate-limit principal names. `BASIC` omits the source connection
   * and omits principal names from rate limits. Defaults to `BASIC` when unset.
   */
  view?: ListMcpServicesRequest_View | undefined;
}

/** Response for listing MCP services. */
export interface ListMcpServicesResponse {
  /** The list of MCP services. */
  mcpServices?: McpService[] | undefined;
  /**
   * Pagination token for retrieving the next page. Empty when there are no
   * more results.
   */
  nextPageToken?: string | undefined;
}

/** Request to list model provider services. */
export interface ListModelProviderServicesRequest {
  /**
   * Parent schema to list within, in the form
   * `schemas/{catalog}.{schema}`. Required. Each `{...}` component is capped at
   * 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Maximum number of provider services to return. Defaults to 200 when unset or
   * 0; the maximum is 1000 for `view = BASIC` and 200 for `view = FULL`. Use
   * `page_token` to retrieve additional pages.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token from the previous response. */
  pageToken?: string | undefined;
  /**
   * Fields to return for each service. `FULL` includes resolved
   * service-credential and inference-table details and rate-limit principal
   * names. `BASIC` omits those details and principal names from rate limits.
   * Defaults to `BASIC` when unset.
   */
  view?: ListModelProviderServicesRequest_View | undefined;
}

/** Response for listing model provider services. */
export interface ListModelProviderServicesResponse {
  /** The list of model provider services. */
  modelProviderServices?: ModelProviderService[] | undefined;
  /**
   * Pagination token for retrieving the next page. Empty when there are no
   * more results.
   */
  nextPageToken?: string | undefined;
}

/** Request to list model services. */
export interface ListModelServicesRequest {
  /**
   * Parent schema to list within, in the form
   * `schemas/{catalog}.{schema}`. Required. Each `{...}` component is capped at
   * 255 characters individually.
   */
  parent?: string | undefined;
  /**
   * Maximum number of model services to return. Defaults to 200 when unset or 0;
   * the maximum is 1000 for `view = BASIC` and 200 for `view = FULL`. Use
   * `page_token` to retrieve additional pages.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token from the previous response. */
  pageToken?: string | undefined;
  /**
   * Fields to return for each service. `FULL` includes destinations,
   * inference-table details, and rate-limit principal names. `BASIC` omits
   * destinations and inference-table details and omits principal names from
   * rate limits. Defaults to `BASIC` when unset.
   */
  view?: ListModelServicesRequest_View | undefined;
}

/** Response for listing model services. */
export interface ListModelServicesResponse {
  /** The list of model services. */
  modelServices?: ModelService[] | undefined;
  /**
   * Pagination token for retrieving the next page. Empty when there are no
   * more results.
   */
  nextPageToken?: string | undefined;
}

/**
 * Request to list skills. Accepts `parent`, `page_size`, and `page_token`.
 * v1 supports schema-level listing only.
 */
export interface ListSkillsRequest {
  /**
   * Name of the parent schema. Format: `schemas/{catalog}.{schema}`.
   * Each `{...}` component is capped at 255 characters individually.
   * Required: skill listing is schema-scoped, so `parent` must be set; an unset
   * or empty `parent` is rejected with INVALID_PARAMETER_VALUE.
   */
  parent?: string | undefined;
  /**
   * Maximum number of skills to return. Defaults to 200 when unset or 0; the
   * maximum is 200. Use `page_token` to retrieve additional pages.
   */
  pageSize?: number | undefined;
  /** Opaque pagination token from a previous request. */
  pageToken?: string | undefined;
}

/** Response for listing skills. */
export interface ListSkillsResponse {
  /** The list of skills. */
  skills?: Skill[] | undefined;
  /** Pagination token for retrieving the next page of results. */
  nextPageToken?: string | undefined;
}

/**
 * A Unity Catalog securable that registers an MCP server through a Unity
 * Catalog connection and exposes its tools for discovery, authorization, and
 * invocation.
 */
export interface McpService {
  /**
   * Resource name of the MCP service.
   * Format: `mcp-services/{catalog}.{schema}.{mcp_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   * The server derives the name on Create from
   * `parent` and `mcp_service_id`; it is required and immutable on Update,
   * Get, and Delete.
   */
  name?: string | undefined;
  /** Username, group name, or service principal application ID of the MCP service owner. */
  effectiveOwner?: string | undefined;
  /** Unique identifier of the metastore that contains the MCP service. */
  metastoreId?: string | undefined;
  /** Time the MCP service was created. */
  createTime?: Temporal.Instant | undefined;
  /** Username or service principal application ID of the principal that created the MCP service. */
  createdBy?: string | undefined;
  /** Time the MCP service was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /**
   * Username or service principal application ID of the principal that last updated the MCP
   * service.
   */
  updatedBy?: string | undefined;
  /** User-provided description. */
  comment?: string | undefined;
  /**
   * Connection, tool selectors, and rate limits. Required on Create. On Update,
   * provide this field when `update_mask` contains `config` or one of its
   * subpaths.
   */
  config?: McpServiceConfig | undefined;
  /**
   * Optimistic concurrency token returned on every read. To make an Update or
   * Delete conditional, pass the last-read value in that request's `etag`
   * field. In REST responses, this value is a base64 string; URL-encode it when
   * setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/**
 * Operational configuration for an MCP service. Groups the source reference,
 * tool selectors, and rate limits -- the fields that configure how the MCP
 * service behaves at invocation time.
 */
export interface McpServiceConfig {
  /**
   * Polymorphic reference to where the MCP server lives.
   * (-- MCP_SERVICE is a single-kind securable (`MCP_SERVICE_STANDARD`) with three
   * source variants: `source_connection` (a UC Connection FQN), `internal` (a
   * Databricks-hosted MCP server), and `source_app` (a Databricks App). Future
   * MANAGED variants (if introduced) would slot additional oneof entries here.
   *
   * JSON shape: the active oneof variant appears as a sibling field on `config`
   * (proto JSON does not nest the oneof container name). E.g.:
   * { "config": {
   * "source_connection": {"name": "connections/main.default.gh"},
   * "include_tool_selectors": ["read_*"], ...
   * } }
   * { "config": { "internal": {}, ... } }
   * { "config": { "source_app": {"name": "my-mcp-app"}, ... } }
   * Future variants slot in the same way, e.g. `{"config": {"genie": {...}}}`.
   * The oneof shape lets future kinds add type-specific reference shapes
   * without a wire-format bump. --)
   */
  source?:
    | {
        $case: 'sourceConnection';
        /** Unity Catalog connection referencing the MCP server. Required on Create. */
        sourceConnection: McpServiceConfig_SourceConnection;
      }
    | undefined;
  /**
   * Tool names or prefix patterns to expose from the MCP server. Use exact
   * tool names or prefix patterns such as `read_*`. An empty list exposes all
   * tools. At most 1,024 selectors are allowed, and each selector can contain
   * at most 256 characters.
   */
  includeToolSelectors?: string[] | undefined;
  /**
   * Rate limits for tool invocations. Supported scopes are user, group, service
   * principal, the service as a whole, and each user by default. Request and
   * token limits are supported. Empty when no rate limit is configured.
   */
  rateLimits?: RateLimit[] | undefined;
}

/**
 * Unity Catalog connection that points to the MCP server. On Create, provide
 * `name` in the schema-scoped form
 * `connections/{catalog}.{schema}.{connection}`. On read, the service
 * populates the resolved connection metadata. If the connection is deleted,
 * its reference remains visible so you can identify the broken dependency.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface McpServiceConfig_SourceConnection {
  /**
   * Resource name of the Unity Catalog connection used to access the MCP
   * server, in the form `connections/{catalog}.{schema}.{connection}`.
   */
  name?: string | undefined;
  /**
   * Whether the referenced connection has been deleted. The MCP service keeps
   * the reference so callers can identify the broken dependency; tool
   * invocation fails until the source connection is updated.
   */
  isDeleted?: boolean | undefined;
  /**
   * Read-only, non-secret connection options returned as a flat map. May include
   * `authorization_endpoint` (OAuth authorize URL), `token_endpoint` (token-exchange
   * URL), `oauth_scope` (space-separated scopes), `client_id` (OAuth client ID), and
   * `oauth_provider` (the OAuth provider) for the U2M authorize request.
   * Enterprise-managed authorization (EMA) also uses these keys:
   * - `ema_enabled`: saved enablement, as the string `"true"` or `"false"`.
   * - `aud_tenant`: configured enterprise audience.
   * - `idp_connection_id`: UUID of the identity provider bound to a live backing connection.
   * - `idp_connection_name`: current public name of that IdP; omitted if the IdP is
   * deleted or its name cannot be resolved, even when its UUID remains.
   * - `ema_supported`: `"true"` when a non-browse GetMcpService reports EMA as available;
   * omitted from other responses and when EMA is unavailable.
   * Unset or inapplicable keys are omitted. Configure EMA through the UC Connection API;
   * these options are read-only on MCP services.
   */
  options?: Record<string, string> | undefined;
}

/** A caller's per-user OAuth credential for an MCP service. */
export interface McpServiceUserMappedCredential {
  /**
   * Token-expiry info for the credential, returned as a flat map: `access_token_expiration` (always
   * set) and `refresh_token_expiration` (set when the credential has a refresh token). Both values
   * are timestamps.
   */
  options?: Record<string, string> | undefined;
  /**
   * Provisioning state of the credential. `ACTIVE` means the caller is logged in and the credential
   * is usable; any other state means the login has not completed.
   */
  provisioningInfo?: ProvisioningInfo | undefined;
}

/** Login input for an MCP service user credential. Carries the OAuth exchange fields as a flat map. */
export interface McpServiceUserMappedCredentialLogin {
  /** OAuth exchange fields: `pkce_verifier`, `authorization_code`, and `oauth_redirect_uri`. */
  options?: Record<string, string> | undefined;
}

/**
 * A Unity Catalog securable that stores authentication and request
 * configuration for an external model provider, such as OpenAI, Azure OpenAI,
 * or Amazon Bedrock. Model service destinations reference it to send requests
 * to that provider.
 *
 * A model provider service can be referenced by multiple model services. A
 * model service can route across multiple model provider services for traffic
 * splitting or failover.
 */
export interface ModelProviderService {
  /**
   * Resource name of the provider service.
   * Format: `model-provider-services/{catalog}.{schema}.{model_provider_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   * The server derives the name on Create from
   * `parent` and `model_provider_service_id`; it is required and immutable on
   * Update, Get, and Delete.
   */
  name?: string | undefined;
  /** Username or group name of the model provider service owner. */
  effectiveOwner?: string | undefined;
  /** Unique identifier of the metastore that contains the model provider service. */
  metastoreId?: string | undefined;
  /** Time the provider service was created. */
  createTime?: Temporal.Instant | undefined;
  /** Username of the user who created the model provider service. */
  createdBy?: string | undefined;
  /** Time the provider service was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /** Username of the user who last updated the model provider service. */
  updatedBy?: string | undefined;
  /** User-provided description. */
  comment?: string | undefined;
  /**
   * Optimistic concurrency token returned on every read. To make an Update or
   * Delete conditional, pass the last-read value in that request's `etag`
   * field. In REST responses, this value is a base64 string; URL-encode it when
   * setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
  /**
   * Provider authentication, exposed models, request-forwarding controls, rate
   * limits, and payload logging. Required on Create. On Update, it is required
   * only when `config` or one of its subpaths appears in `update_mask`.
   */
  config?: ModelProviderServiceConfig | undefined;
}

/**
 * Behavioral configuration for a ModelProviderService: provider authentication
 * and provider-specific fields, the catalog of models this provider
 * service can route to, and the passthrough policy that governs how request
 * headers, query parameters, and unmanaged subpaths cross the trust boundary
 * to the upstream provider.
 */
export interface ModelProviderServiceConfig {
  /**
   * External model provider. Required on Create and immutable thereafter. Set
   * the matching provider-specific configuration, such as `openai`,
   * `azure_openai`, or `amazon_bedrock`.
   */
  providerType?:
    | ModelProviderServiceConfig_ExternalModelProviderType
    | undefined;
  /**
   * Provider-specific configuration. Exactly one variant must be set, and it
   * must match `provider_type`. Supply secret values in the nested `plaintext`
   * field. Secret values are stored encrypted and omitted from responses;
   * non-secret configuration fields are returned as stored.
   *
   * (-- Declarative tooling must treat `plaintext` as write-only because it
   * never round-trips on reads. --)
   *
   * (-- Secrets are persisted as the encrypted credential of a per-MPS UC
   * SchemaConnection (`CONNECTION_HTTP_BEARER`). The auto-minted
   * SchemaConnection is user-owned but hidden from the user, so it is not
   * surfaced as a connection they manage directly even though the
   * credential could in principle be changed out of band. --)
   *
   * (-- Field-behavior on the per-provider config fields:
   * `(google.api.field_behavior) = OPTIONAL` everywhere on the
   * *DirectConfig descendants, with Create-time requirements enforced
   * in the validator. Proto-level REQUIRED is deliberately not used
   * per the `proto-required-vs-update-mask` guardrail: REQUIRED would
   * reject sparse Update requests that legitimately omit a field whose
   * value is unchanged, breaking AIP-134 partial-Update. The
   * user-facing javadoc on each field states which fields are required
   * on Create. --)
   */
  provider?:
    | {
        $case: 'openai';
        /**
         * Configuration for OpenAI. Set this field when `provider_type` is
         * `EXTERNAL_MODEL_PROVIDER_TYPE_OPENAI`.
         */
        openai: ModelProviderServiceConfig_OpenAiProviderConfig;
      }
    | {
        $case: 'azureOpenai';
        /**
         * Configuration for Azure OpenAI. Set this field when `provider_type` is
         * `EXTERNAL_MODEL_PROVIDER_TYPE_AZURE_OPENAI`.
         */
        azureOpenai: ModelProviderServiceConfig_AzureOpenAiProviderConfig;
      }
    | {
        $case: 'anthropic';
        /**
         * Configuration for Anthropic. Set this field when `provider_type` is
         * `EXTERNAL_MODEL_PROVIDER_TYPE_ANTHROPIC`.
         */
        anthropic: ModelProviderServiceConfig_AnthropicProviderConfig;
      }
    | {
        $case: 'amazonBedrock';
        /**
         * Configuration for Amazon Bedrock. Set this field when `provider_type` is
         * `EXTERNAL_MODEL_PROVIDER_TYPE_AMAZON_BEDROCK`.
         */
        amazonBedrock: ModelProviderServiceConfig_AmazonBedrockProviderConfig;
      }
    | {
        $case: 'custom';
        /**
         * Configuration for a custom OpenAI-compatible provider. Set this field when
         * `provider_type` is `EXTERNAL_MODEL_PROVIDER_TYPE_CUSTOM`.
         */
        custom: ModelProviderServiceConfig_CustomProviderConfig;
      }
    | {
        $case: 'microsoftFoundry';
        /**
         * Configuration for Microsoft Foundry. Set this field when
         * `provider_type` is `EXTERNAL_MODEL_PROVIDER_TYPE_MICROSOFT_FOUNDRY`.
         */
        microsoftFoundry: ModelProviderServiceConfig_MicrosoftFoundryProviderConfig;
      }
    | {
        $case: 'geminiEnterprise';
        /**
         * Configuration for Google Gemini Enterprise. Set this field when
         * `provider_type` is `EXTERNAL_MODEL_PROVIDER_TYPE_GEMINI_ENTERPRISE`.
         */
        geminiEnterprise: ModelProviderServiceConfig_GeminiEnterpriseProviderConfig;
      }
    | {
        $case: 'bedrockMantle';
        /**
         * Configuration for Amazon Bedrock Mantle, with the same fields as
         * `amazon_bedrock`. Set this field when `provider_type` is
         * `EXTERNAL_MODEL_PROVIDER_TYPE_BEDROCK_MANTLE`.
         */
        bedrockMantle: ModelProviderServiceConfig_AmazonBedrockProviderConfig;
      }
    | undefined;
  /**
   * When true, allows models from the provider's built-in model catalog in
   * addition to explicit `targets`. When false, only models listed in `targets`
   * are routable. Defaults to false. CUSTOM providers have no built-in model
   * catalog and must leave this false and list their models in `targets`.
   */
  allowAllTargets?: boolean | undefined;
  /**
   * Models and provider-native API types exposed by this provider service. Each
   * entry must include at least one `native_api_types` value. When
   * `allow_all_targets` is false, at least one entry is required and model
   * service destinations can reference only listed models. When
   * `allow_all_targets` is true, models from the provider's built-in model
   * catalog are also routable. CUSTOM providers must explicitly list their
   * models here and cannot enable `allow_all_targets`.
   */
  targets?: ModelProviderServiceConfig_ModelTargetConfig[] | undefined;
  /**
   * Whether to forward incoming HTTP headers to the upstream provider. Defaults
   * to false and is configured for the entire provider service, not per request.
   * Upstream authentication is configured separately in the provider-specific
   * configuration.
   */
  forwardHeaders?: boolean | undefined;
  /**
   * Whether to forward incoming query parameters to the upstream provider.
   * Defaults to false and is configured for the entire provider service, not
   * per request.
   */
  forwardQueryParameters?: boolean | undefined;
  /**
   * Whether to proxy paths that AI Gateway does not recognize as configured
   * provider-native API types. Defaults to false. When true, these paths are
   * forwarded unchanged to the upstream provider. When false, only
   * recognized API paths are served. Enabling this broadens the upstream API
   * surface exposed through the provider service. AI Gateway cannot evaluate
   * Service Policies on opaque unmanaged requests, so unmanaged requests are
   * rejected whenever Service Policies are attached to this securable.
   */
  forwardUnmanagedPaths?: boolean | undefined;
  /**
   * Rate limits for requests sent directly to this provider service. Requests
   * routed through a model service use that model service's rate limits instead.
   */
  rateLimits?: RateLimit[] | undefined;
  /**
   * Payload logging configuration for requests sent directly to this provider
   * service. Requests routed through a model service are captured by that model
   * service's inference table instead.
   */
  inferenceTable?: InferenceTableConfig | undefined;
  /**
   * Pricing configuration for this provider service. An explicitly empty
   * configuration is retained on Create and Update and applies no adjustment.
   */
  pricing?: ModelProviderServiceConfig_ProviderPricingConfig | undefined;
}

/** Amazon Bedrock provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AmazonBedrockProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** Amazon Bedrock region and authentication configuration. */
        direct: ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig;
      }
    | undefined;
}

/**
 * Direct form of Amazon Bedrock provider config.
 *
 * Authentication is one of two mutually exclusive modes, exactly one of which
 * must be supplied on Create:
 * - Access keys: set `aws_access_key`, leave `service_credential` unset.
 * - Unity Catalog service credential: set `service_credential.name` to the
 * resource name `credentials/{name}`, leave `aws_access_key` unset. The
 * credential value lives in Unity Catalog and is referenced by name, not
 * held on this message.
 * Setting more than one mode is rejected.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig {
  /**
   * AWS region where the Bedrock endpoint is hosted (e.g., `us-east-1`).
   * Required on Create.
   */
  region?: string | undefined;
  /** Authentication mode. Exactly one variant may be set. */
  authMode?:
    | {
        $case: 'serviceCredential';
        /**
         * Reference to a Unity Catalog service credential authorizing Bedrock
         * requests. On Create, supply `service_credential.name` in the form
         * `credentials/{name}`. Required on Create when using service-credential
         * authentication; mutually exclusive with `aws_access_key`. The credential
         * is referenced by name; its value is not carried here. Only
         * supported on AWS-hosted workspaces.
         */
        serviceCredential: ModelProviderServiceConfig_ServiceCredential;
      }
    | {
        $case: 'awsAccessKey';
        /**
         * AWS access-key-pair authentication. Set `access_key_id` and
         * `secret_access_key.plaintext`. Mutually exclusive with
         * `service_credential`.
         */
        awsAccessKey: ModelProviderServiceConfig_AwsAccessKey;
      }
    | undefined;
}

/**
 * Anthropic provider configuration. Exactly one of `direct` or `relayed` must
 * be set on Create; the two are mutually exclusive.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AnthropicProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set: an inline
   * credential (`direct`) or credential-less relaying (`relayed`).
   * (-- Anthropic is the only provider with a non-direct mode today. The oneof
   * enforces direct-vs-relayed exclusivity on the wire; the validator still
   * enforces that one of them is set on Create and per-mode completeness
   * (e.g. relayed.plan_type). --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /**
         * Direct authentication with an API key supplied in
         * `direct.api_key.plaintext`. Required unless `relayed` is set.
         */
        direct: ModelProviderServiceConfig_AnthropicProviderDirectConfig;
      }
    | {
        $case: 'relayed';
        /**
         * Relayed authentication. Each inference request supplies the caller's
         * OAuth token, which is forwarded to Anthropic. No Anthropic credential is
         * stored. Mutually exclusive with `direct`.
         */
        relayed: ModelProviderServiceConfig_AnthropicProviderRelayedConfig;
      }
    | undefined;
}

/** Direct form of Anthropic provider config. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AnthropicProviderDirectConfig {
  /**
   * Authentication mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future auth modes (e.g. a UC service credential)
   * can be added as additional variants without a breaking change. --)
   */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * Anthropic API key. Required when creating the service. Supply the value
         * in `api_key.plaintext`.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | undefined;
}

/**
 * Relayed Anthropic provider configuration. Each inference request supplies
 * the caller's OAuth token, which is forwarded to Anthropic. No Anthropic
 * credential is stored.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AnthropicProviderRelayedConfig {}

/** AWS access-key-pair auth for Amazon Bedrock: a SigV4-signing key pair. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AwsAccessKey {
  /**
   * AWS access key ID. Required on Create when using access-key auth. Treated as
   * username-equivalent (not a secret value): round-trips on reads and is
   * scrubbed from audit logs.
   */
  accessKeyId?: string | undefined;
  /**
   * AWS secret access key paired with `access_key_id`. Required when creating
   * a service with access-key authentication. Supply the value in
   * `secret_access_key.plaintext`.
   */
  secretAccessKey?: ModelProviderServiceConfig_ProviderSecret | undefined;
}

/** Azure OpenAI provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AzureOpenAiProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** Azure OpenAI endpoint and authentication configuration. */
        direct: ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig;
      }
    | undefined;
}

/**
 * Direct form of Azure OpenAI provider config. Exactly one of three
 * mutually-exclusive auth modes must be supplied on Create:
 * - API key: set `api_key`, leave `entra_service_principal` and
 * `service_credential` unset.
 * - Entra ID (service principal): set `entra_service_principal`, leave
 * `api_key` and `service_credential` unset.
 * - Unity Catalog service credential: set `service_credential.name` to the
 * resource name `credentials/{name}`, leave `api_key` and
 * `entra_service_principal` unset. The credential value lives in Unity
 * Catalog and is referenced by name, not held on this message. Only
 * supported on Azure-hosted workspaces.
 * Setting more than one mode is rejected.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig {
  /**
   * Full Azure OpenAI endpoint base URL, e.g.
   * `https://myresource.openai.azure.com`. Required on Create.
   */
  baseUrl?: string | undefined;
  /** Authentication mode. Exactly one variant may be set. */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * Azure OpenAI API key. Supply the value in `api_key.plaintext`. Mutually
         * exclusive with Entra ID and Unity Catalog service credential
         * authentication.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | {
        $case: 'serviceCredential';
        /**
         * Reference to a Unity Catalog service credential authorizing Azure OpenAI
         * requests. On Create, supply `service_credential.name` in the form
         * `credentials/{name}`. Required on Create when using service-credential
         * authentication; mutually exclusive with `api_key` and
         * `entra_service_principal`. The credential is referenced by name; its value
         * is not carried here. Only supported on Azure-hosted workspaces.
         */
        serviceCredential: ModelProviderServiceConfig_ServiceCredential;
      }
    | {
        $case: 'entraServicePrincipal';
        /**
         * Entra ID service-principal authentication. Set `tenant_id`, `client_id`,
         * and `client_secret.plaintext`. Mutually exclusive with `api_key` and
         * `service_credential`.
         */
        entraServicePrincipal: ModelProviderServiceConfig_EntraServicePrincipal;
      }
    | undefined;
}

/**
 * Header-based API-key authentication for a custom provider: the secret is
 * forwarded on outbound requests under a caller-chosen HTTP header, as
 * `<api_key_name>: <api_key_value>`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth {
  /**
   * HTTP header name that carries the API key on outbound requests (e.g.,
   * `Ocp-Apim-Subscription-Key`). The value forwarded under this header is
   * supplied via `api_key_value`.
   */
  apiKeyName?: string | undefined;
  /**
   * Secret value forwarded under the `api_key_name` header on outbound
   * requests. Supply the value in `api_key_value.plaintext`.
   */
  apiKeyValue?: ModelProviderServiceConfig_ProviderSecret | undefined;
}

/** Custom OpenAI-compatible provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_CustomProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** Endpoint and authentication configuration for the custom provider. */
        direct: ModelProviderServiceConfig_CustomProviderDirectConfig;
      }
    | undefined;
}

/**
 * Direct form of a custom provider configuration. Set `api_key` to send the
 * secret as an `Authorization` bearer token, or `header_auth` to forward it
 * under a caller-chosen HTTP header.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_CustomProviderDirectConfig {
  /**
   * Endpoint URL of the OpenAI-compatible service (e.g.,
   * `https://api.example.com/v1`). Required on Create.
   */
  baseUrl?: string | undefined;
  /**
   * Authentication configuration.
   * (-- Mutual exclusivity is enforced by the oneof on the wire. --)
   */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * Bearer token forwarded in the `Authorization` header. Supply the value
         * in `api_key.plaintext`.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | {
        $case: 'headerAuth';
        /**
         * Header-based API-key auth: the secret is forwarded on outbound requests
         * under a caller-chosen HTTP header rather than as an `Authorization`
         * bearer token. Set this instead of `api_key` for header auth.
         */
        headerAuth: ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth;
      }
    | undefined;
}

/**
 * Entra ID (Azure AD) service-principal authentication. The `tenant_id` and
 * `client_id` identify the service principal, and `client_secret` authenticates
 * it. AI Gateway exchanges these credentials for an Entra bearer token for
 * requests to Azure OpenAI or Microsoft Foundry.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_EntraServicePrincipal {
  /** Entra ID (Azure AD) tenant ID. Required on Create. */
  tenantId?: string | undefined;
  /** Entra ID client (application) ID. Required on Create. */
  clientId?: string | undefined;
  /**
   * How the service principal proves its identity. Exactly one variant must be
   * set on Create. Today only `client_secret` is supported.
   * (-- A oneof so additional proof mechanisms can be added as non-breaking
   * variants without changing the tenant_id / client_id identity fields. --)
   */
  credential?:
    | {
        $case: 'clientSecret';
        /** Entra ID client secret. Supply the value in `client_secret.plaintext`. */
        clientSecret: ModelProviderServiceConfig_ProviderSecret;
      }
    | undefined;
}

/** Gemini Enterprise provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_GeminiEnterpriseProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** Gemini Enterprise project, region, and authentication configuration. */
        direct: ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig;
      }
    | undefined;
}

/**
 * Direct Gemini Enterprise provider configuration. An API key is required
 * when creating the service.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig {
  /** Authentication mode. Exactly one variant may be set. */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * Google Gemini Enterprise API key. Required when creating the service.
         * Supply the value in `api_key.plaintext`.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | {
        $case: 'serviceCredential';
        /**
         * Reference to a Unity Catalog service credential authorizing Gemini
         * Enterprise requests. On Create, supply `service_credential.name` as
         * `credentials/{name}`; required when using service-credential
         * authentication and mutually exclusive with `api_key`. The credential is
         * referenced by name; its value is not carried here. On read, the resolved
         * `id` and `is_deleted` are also populated. Supported only on GCP-hosted
         * workspaces.
         */
        serviceCredential: ModelProviderServiceConfig_ServiceCredential;
      }
    | undefined;
  /** GCP project ID hosting the Gemini Enterprise endpoint. Required on Create. */
  projectId?: string | undefined;
  /**
   * GCP region of the Gemini Enterprise endpoint (e.g., `us-central1`).
   * Required on Create.
   */
  region?: string | undefined;
}

/** Microsoft Foundry provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_MicrosoftFoundryProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** Microsoft Foundry endpoint and authentication configuration. */
        direct: ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig;
      }
    | undefined;
}

/**
 * Direct form of Microsoft Foundry provider config.
 *
 * Authentication is one of three mutually exclusive modes, exactly one of which
 * must be supplied on Create:
 * - API key: set `api_key`, leave `entra_service_principal` and
 * `service_credential` unset.
 * - Entra ID (service principal): set `entra_service_principal`, leave
 * `api_key` and `service_credential` unset. AI Gateway exchanges these for
 * an Entra bearer token on outbound requests via the OAuth2
 * client-credentials grant.
 * - Unity Catalog service credential: set `service_credential.name` to the
 * resource name `credentials/{name}`, leave `api_key` and
 * `entra_service_principal` unset. The credential value lives in Unity
 * Catalog and is referenced by name, not held on this message. Only
 * supported on Azure-hosted workspaces.
 * Setting more than one mode is rejected.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig {
  /** Microsoft Foundry endpoint URL. Required on Create. */
  baseUrl?: string | undefined;
  /** Authentication mode. Exactly one variant may be set. */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * Microsoft Foundry API key. Supply the value in `api_key.plaintext`.
         * Mutually exclusive with Entra ID and Unity Catalog service credential
         * authentication.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | {
        $case: 'serviceCredential';
        /**
         * Reference to a Unity Catalog service credential authorizing Microsoft
         * Foundry requests. On Create, supply `service_credential.name` in the form
         * `credentials/{name}`. Required on Create when using service-credential
         * authentication; mutually exclusive with `api_key` and
         * `entra_service_principal`. The credential is referenced by name; its value
         * is not carried here. Only supported on Azure-hosted workspaces.
         */
        serviceCredential: ModelProviderServiceConfig_ServiceCredential;
      }
    | {
        $case: 'entraServicePrincipal';
        /**
         * Entra ID service-principal authentication. Set `tenant_id`, `client_id`,
         * and `client_secret.plaintext`. Mutually exclusive with `api_key` and
         * `service_credential`.
         */
        entraServicePrincipal: ModelProviderServiceConfig_EntraServicePrincipal;
      }
    | undefined;
}

/**
 * Model target configuration shared by model provider service targets and
 * external model destinations on model services.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_ModelTargetConfig {
  /**
   * Provider-side model identifier, such as `gpt-5` or `claude-opus-4-7`.
   * This identifies a model at the upstream provider; it is not a Unity
   * Catalog model resource.
   */
  model?: string | undefined;
  /**
   * Provider-native API types supported by this model, such as
   * `openai/v1/chat/completions`. A model provider service target requires at
   * least one value. A model service destination may omit the list to use the
   * matching provider service target's types when available. AI Gateway uses
   * the selected types for translation. At most 64 entries of 256 characters
   * each are allowed.
   */
  nativeApiTypes?: string[] | undefined;
  /**
   * Relative path appended to a custom provider's `base_url` for this model,
   * such as `serve/openai/chat`. Nonempty values are only supported for
   * custom model provider service targets; other provider types reject them.
   * Model service destinations do not support this field. Do not include
   * URI templates, queries, or fragments. When empty, `base_url` is used unchanged.
   */
  endpointRoute?: string | undefined;
}

/** OpenAI provider configuration. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_OpenAiProviderConfig {
  /**
   * Provider configuration mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future non-direct modes can be added as additional
   * variants without a breaking change. --)
   */
  providerMode?:
    | {
        $case: 'direct';
        /** OpenAI configuration with an API key supplied in the request. */
        direct: ModelProviderServiceConfig_OpenAiProviderDirectConfig;
      }
    | undefined;
}

/** Direct (inline-credentials) form of the OpenAI provider config. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_OpenAiProviderDirectConfig {
  /**
   * Authentication mode. Exactly one variant may be set.
   * (-- Wrapped in a oneof so future auth modes (e.g. a UC service credential)
   * can be added as additional variants without a breaking change. --)
   */
  authMode?:
    | {
        $case: 'apiKey';
        /**
         * OpenAI API key. Required when creating the service. Supply the value in
         * `api_key.plaintext`.
         */
        apiKey: ModelProviderServiceConfig_ProviderSecret;
      }
    | undefined;
  /**
   * Optional OpenAI organization ID. When set, the platform forwards it as
   * the `OpenAI-Organization` header.
   */
  organization?: string | undefined;
  /**
   * Optional custom base URL. Defaults to `https://api.openai.com/v1`. Use for
   * OpenAI-API-compatible third-party endpoints or in-network proxies.
   */
  baseUrl?: string | undefined;
}

/**
 * Pricing adjustments applied to this provider service's external-model spend
 * estimates.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_ProviderPricingConfig {
  /**
   * Provider-wide adjustment to external-model spend estimates in basis points:
   * 2000 = 20% off; -2000 = a 20% markup. Negative values have no lower bound
   * beyond the int32 range. Values cannot exceed 10000 (100% off). An omitted
   * value or zero leaves the estimate unchanged.
   */
  defaultDiscountBasisPoints?: number | undefined;
}

/**
 * A secret value supplied as part of an inline provider config. The caller
 * supplies the value as inline `plaintext` on writes; the platform stores it
 * encrypted. The `plaintext` field is `INPUT_ONLY` and never round-trips on
 * reads.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_ProviderSecret {
  /**
   * How the credential value is supplied. Exactly one variant may be set.
   * (-- Wrapped in a oneof so a non-plaintext source can be added as an
   * additional variant without a breaking change; `secret_reference` is
   * that variant, and further sources can follow the same way. --)
   */
  value?:
    | {
        $case: 'plaintext';
        /**
         * Inline plaintext credential. The value is write-only and never
         * round-trips on reads. Get and List responses omit `plaintext`; the
         * enclosing secret object remains present to indicate that a secret is
         * configured.
         */
        plaintext: string;
      }
    | {
        $case: 'secretReference';
        /**
         * Reference to a customer-owned UC Secret that carries this secret value.
         * The value is read at invoke time under the model provider service
         * owner's access and is never copied onto the model provider service, so
         * rotating the UC Secret takes effect with no change to the model provider
         * service. On Create, supply `secret_reference.name` as
         * `secrets/{catalog}.{schema}.{secret}`.
         */
        secretReference: ModelProviderServiceConfig_SecretReference;
      }
    | undefined;
}

/**
 * Reference to a customer-owned UC Secret backing a secret-bearing provider
 * field, in the `ProviderSecret.secret_reference` arm.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_SecretReference {
  /**
   * Resource name of the bound UC Secret, in the form
   * `secrets/{catalog}.{schema}.{secret}`. On Create the caller supplies the
   * name here. On read it reflects the secret's current name at read time.
   */
  name?: string | undefined;
}

/**
 * The customer-owned Unity Catalog service credential a model provider service
 * uses to authenticate to its provider, referenced by name.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelProviderServiceConfig_ServiceCredential {
  /**
   * Resource name of the bound Unity Catalog service credential, in the form
   * `credentials/{name}`. Supply this field when creating the service or
   * rebinding its credential. On read, it reflects the credential's current
   * name.
   */
  name?: string | undefined;
}

/**
 * A governed AI Gateway endpoint in Unity Catalog that routes inference
 * requests to one or more destinations, such as a Databricks foundation model
 * or an external model reached through a model provider service. Applies
 * centralized access control, rate limits, and auditing to its traffic.
 */
export interface ModelService {
  /**
   * Resource name of the model service.
   * Format: `model-services/{catalog}.{schema}.{model_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   * The server derives the name on Create from
   * `parent` and `model_service_id`; it is required and immutable on Update,
   * Get, and Delete.
   */
  name?: string | undefined;
  /** Username or group name of the model service owner. */
  effectiveOwner?: string | undefined;
  /** Unique identifier of the metastore that contains the model service. */
  metastoreId?: string | undefined;
  /** Time the model service was created. */
  createTime?: Temporal.Instant | undefined;
  /** Username of the user who created the model service. */
  createdBy?: string | undefined;
  /** Time the model service was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /** Username of the user who last updated the model service. */
  updatedBy?: string | undefined;
  /** User-provided description. */
  comment?: string | undefined;
  /**
   * Destinations, routing, rate limits, and payload logging configuration.
   * Required on Create. On Update, provide this field when `update_mask`
   * contains `config` or one of its subpaths.
   */
  config?: ModelServiceConfig | undefined;
  /**
   * Optimistic concurrency token returned on every read. To make an Update or
   * Delete conditional, pass the last-read value in that request's `etag`
   * field. In REST responses, this value is a base64 string; URL-encode it when
   * setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
  /**
   * API types supported across this service's destinations, such as
   * `openai/v1/chat/completions`, `openai/v1/embeddings`, and
   * `mlflow/v1/chat/completions`. Derived from the backing models and providers
   * at read time.
   */
  supportedApiTypes?: string[] | undefined;
}

/** Operational configuration wrapped around the ModelService resource. */
export interface ModelServiceConfig {
  /**
   * Routing configuration: the primary destinations that receive traffic and
   * the fallback destinations tried when a primary destination fails.
   */
  routing?: ModelServiceConfig_RoutingConfig | undefined;
  /** Rate limits applied to requests routed through this model service. */
  rateLimits?: RateLimit[] | undefined;
  /**
   * Configuration for logging request and response payloads to a Unity
   * Catalog inference table. Omit this field to leave payload logging off.
   */
  inferenceTable?: InferenceTableConfig | undefined;
}

/**
 * A destination the model service can route traffic to. Exactly one of the
 * per-type configs inside `type_config` must be set, and it must match
 * `destination_type`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_DestinationConfig {
  /**
   * Label that identifies this destination. Names are compared
   * case-insensitively and must be unique within the primary destinations and
   * within the fallback destinations.
   */
  name?: string | undefined;
  /**
   * Backing-model category. Provide the matching type-specific configuration
   * and leave the other type-specific configurations unset.
   */
  destinationType?:
    | ModelServiceConfig_DestinationConfig_DestinationType
    | undefined;
  /**
   * Percentage of primary traffic sent to this destination, from 0 to 100.
   * Required when there is more than one primary destination, in which case the
   * primary percentages must sum to 100; a single primary destination receives
   * all traffic. Fallback destinations are ordered and do not use this field.
   */
  trafficPercentage?: number | undefined;
  /** Destination-type-specific configuration. */
  typeConfig?:
    | {
        $case: 'payPerTokenConfig';
        /** Configuration for a pay-per-token Databricks foundation model. */
        payPerTokenConfig: ModelServiceConfig_PayPerTokenConfig;
      }
    | {
        $case: 'provisionedThroughputConfig';
        /** Configuration for a provisioned-throughput Databricks foundation model. */
        provisionedThroughputConfig: ModelServiceConfig_ProvisionedThroughputConfig;
      }
    | {
        $case: 'externalModelConfig';
        /** Configuration for an external model reached through a model provider service. */
        externalModelConfig: ModelServiceConfig_ExternalModelConfig;
      }
    | undefined;
  /**
   * Whether the destination's backing model or model provider service has
   * been deleted. The destination remains visible so you can identify the
   * broken dependency. Requests cannot use this destination until the backing
   * resource is restored or the destination is replaced.
   */
  isDeleted?: boolean | undefined;
}

/**
 * Configuration for an external-foundation-model destination. Provider auth
 * and provider-specific cloud configuration are owned by a separate, governed
 * ModelProviderService entity referenced via `model_provider_service`; the
 * platform resolves the provider at invocation time.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_ExternalModelConfig {
  /**
   * Resource name of the governed ModelProviderService that owns provider
   * auth and provider-specific configuration.
   * Format: `model-provider-services/{catalog}.{schema}.{model_provider_service}`.
   * Each `{...}` component is capped at 255 characters individually.
   */
  modelProviderService?: string | undefined;
  /**
   * Routing target for the destination: the provider-side model selected from
   * the referenced ModelProviderService's `targets` catalog, plus the unified
   * API types the platform should translate to/from at request time.
   */
  target?: ModelProviderServiceConfig_ModelTargetConfig | undefined;
}

/**
 * Fallback routing applied after a primary destination fails. Fallback
 * destinations are tried in the listed order.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_FallbackConfig {
  /** Fallback destinations, tried in the listed order. At most 5 are allowed. */
  destinations?: ModelServiceConfig_DestinationConfig[] | undefined;
}

/**
 * Configuration for a pay-per-token foundation-model destination. Identifies
 * the foundation model by its UC resource name; the platform resolves it to a
 * Model Serving endpoint at request time.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_PayPerTokenConfig {
  /**
   * Resource name of the Unity Catalog foundation model. Pay-per-token
   * foundation models live in the `system.ai` schema, so the name has the
   * form `models/system.ai.{model}`.
   */
  model?: string | undefined;
}

/**
 * Configuration for a provisioned-throughput foundation-model destination.
 * References a pre-existing Model Serving endpoint that serves the model;
 * sizing (provisioned throughput, burst scaling, model version) is owned by
 * the Model Serving endpoint itself, not by this message.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_ProvisionedThroughputConfig {
  /**
   * Name of the backing Model Serving endpoint serving the provisioned-
   * throughput foundation model, in the form `serving-endpoints/{name}`. The
   * same Unity Catalog model can be served on multiple Model Serving endpoints
   * with different throughput, regions, or configurations. The caller selects
   * the endpoint to which this destination routes. The endpoint must exist at
   * create time.
   */
  modelServingEndpoint?: string | undefined;
  /**
   * Resource name of the Unity Catalog model served by the backing endpoint,
   * in the form `models/{catalog}.{schema}.{model}`. Resolved from Model
   * Serving when the model service is created or updated.
   */
  model?: string | undefined;
}

/**
 * Routing configuration for a model service, nesting destinations and
 * fallback under a single sub-message.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ModelServiceConfig_RoutingConfig {
  /**
   * Primary routing destinations. At most 10 are allowed. At least one is
   * required on Create. On Update, provide this list when replacing the full
   * `config` or updating `config.routing.destinations`; other granular routing
   * updates do not require resending destinations. The intermediate
   * `config.routing` mask path is not supported.
   */
  destinations?: ModelServiceConfig_DestinationConfig[] | undefined;
  /**
   * Fallback routing applied after a primary destination fails. Fallback
   * destinations are tried in the listed order.
   */
  fallback?: ModelServiceConfig_FallbackConfig | undefined;
}

/** Status of an asynchronously provisioned resource. */
export interface ProvisioningInfo {
  /** The provisioning state of the resource. */
  state?: ProvisioningInfo_State | undefined;
}

/**
 * A rate limit applied to service requests. Leave `requests` or `tokens`
 * unset to impose no limit on that dimension; set a value to cap that dimension
 * within the renewal period.
 */
export interface RateLimit {
  /**
   * Scope of the rate limit. Depending on this value, the limit applies to a
   * principal, the service as a whole, or each user by default.
   */
  key?: RateLimit_RateLimitKey | undefined;
  /** Interval after which the request and token counters reset. */
  renewalPeriod?: RateLimit_RateLimitRenewalPeriod | undefined;
  /**
   * Principal this limit applies to: user email, group name, or service
   * principal application ID. Required when `key` applies to a user, group, or
   * service principal; otherwise it must be unset.
   */
  principal?: string | undefined;
  /**
   * Maximum requests allowed in one renewal period. Leave unset for no request
   * limit. Set to `0` to deny all requests.
   */
  requests?: bigint | undefined;
  /**
   * Maximum tokens allowed in one renewal period. Leave unset for no token
   * limit. Set to `0` to deny all requests.
   */
  tokens?: bigint | undefined;
}

/**
 * A Skill is an agentskills.io bundle registered in Unity Catalog. Clients
 * transfer bundle bytes through the Files API. FinalizeSkill reads the uploaded
 * SKILL.md and projects its frontmatter onto the Skill metadata.
 */
export interface Skill {
  /**
   * Resource name of the skill.
   * Format: `skills/{catalog}.{schema}.{skill}`.
   * Each `{...}` component is capped at 255 characters individually.
   * The server derives the name on Create from
   * `parent` and `skill_id`; it is required and immutable on Update, Get, and
   * Delete.
   */
  name?: string | undefined;
  /**
   * Name from the most recently successfully finalized SKILL.md. It may differ
   * from the final component of the Skill resource name. Unset until
   * FinalizeSkill succeeds.
   */
  bundleName?: string | undefined;
  /**
   * Description from the most recently successfully finalized SKILL.md. Unset
   * until FinalizeSkill succeeds.
   */
  description?: string | undefined;
  /**
   * Optimistic concurrency token returned on every read. To make an Update or
   * Delete conditional, pass the last-read value in that request's `etag`
   * field. In REST responses, this value is a base64 string; URL-encode it when
   * setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
  /** Time the skill was created. */
  createTime?: Temporal.Instant | undefined;
  /**
   * Time of the most recent Skill metadata mutation. Uploading bundle files
   * alone does not change this value.
   */
  updateTime?: Temporal.Instant | undefined;
  /** Time of the most recent successful FinalizeSkill. Unset until one succeeds. */
  finalizeTime?: Temporal.Instant | undefined;
  /** Username or service principal application ID of the principal that created the skill. */
  createdBy?: string | undefined;
  /** Username or service principal application ID of the principal that last updated the skill. */
  updatedBy?: string | undefined;
  /** Username, group name, or service principal application ID of the skill owner. */
  effectiveOwner?: string | undefined;
  /** Unique identifier of the metastore that contains the skill. */
  metastoreId?: string | undefined;
  /**
   * User-provided comment for the skill, which you can change with UpdateSkill.
   * It is separate from `description`, which the server reads from the SKILL.md
   * frontmatter, and it is preserved across bundle re-uploads and FinalizeSkill.
   * When `comment` is in the update mask, omitting it clears the field, while
   * an explicitly empty string is retained.
   */
  comment?: string | undefined;
}

/** Request to update an MCP service. `name` cannot appear in `update_mask`. */
export interface UpdateMcpServiceRequest {
  /**
   * The MCP service with the updated field values. `name` identifies the
   * resource (`mcp-services/{catalog}.{schema}.{mcp_service}`); only fields
   * listed in `update_mask` are applied.
   */
  mcpService?: McpService | undefined;
  /**
   * Fields to update. Use `config` to replace the entire configuration. The
   * replacement must include every required field; any optional field you omit
   * is cleared. To preserve sibling fields, use one or more granular paths:
   * `comment`, `config.source_connection.name`, `config.include_tool_selectors`, or
   * `config.rate_limits`.
   */
  updateMask?: FieldMask<McpService> | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * update succeeds only if the resource has not changed. Leave unset for an
   * unconditional update. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/**
 * Request to update a model provider service. `name` and `config.provider_type`
 * cannot appear in `update_mask`.
 */
export interface UpdateModelProviderServiceRequest {
  /**
   * The model provider service with the updated field values. `name`
   * identifies the resource
   * (`model-provider-services/{catalog}.{schema}.{model_provider_service}`);
   * only fields listed in `update_mask` are applied.
   */
  modelProviderService?: ModelProviderService | undefined;
  /**
   * Fields to update. Use `config` to replace the configuration's supported
   * fields. The replacement must include every required field. Omitted optional
   * fields in the published schema are cleared, except for the authentication
   * binding behavior described below. To preserve sibling fields, use granular paths:
   * `comment`; `config.provider` to replace the active provider-specific value
   * (for example, `config.openai`; the mask path remains `config.provider`);
   * `config.allow_all_targets`, `config.targets`, `config.forward_headers`,
   * `config.forward_query_parameters`, `config.forward_unmanaged_paths`,
   * `config.rate_limits`, `config.pricing.default_discount_basis_points`, or
   * `config.inference_table`. For a pricing update, an explicitly empty `pricing`
   * object clears the discount but retains the object; omitting `pricing` clears
   * it. `config.pricing` is not a supported mask path. The provider type is
   * immutable. A `config` or `config.provider` replacement that carries no
   * authentication material preserves the existing authentication binding;
   * input-only plaintext does not need to be read back and re-sent for metadata-only
   * updates. When destination credential re-entry enforcement is enabled, changing
   * the destination while retaining an owned bearer Connection requires explicitly
   * re-entering the credential in the provider configuration. Re-entering the same
   * credential is allowed.
   */
  updateMask?: FieldMask<ModelProviderService> | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * update succeeds only if the resource has not changed. Leave unset for an
   * unconditional update. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/**
 * Request to update a model service. `name` cannot appear in `update_mask`;
 * the model service name is immutable.
 */
export interface UpdateModelServiceRequest {
  /**
   * The model service with the updated field values. `name` identifies the
   * resource (`model-services/{catalog}.{schema}.{model_service}`); only
   * fields listed in `update_mask` are applied.
   */
  modelService?: ModelService | undefined;
  /**
   * Fields to update. Use `config` to replace the configuration's supported
   * fields. The replacement must include every required field. Omitted optional
   * fields in the published schema are cleared. To preserve sibling fields, use
   * one or more granular paths:
   * `comment`, `config.routing.destinations`,
   * `config.routing.fallback.destinations`,
   * `config.rate_limits`, or `config.inference_table`. Intermediate paths such
   * as `config.routing` and `config.routing.fallback` are not supported.
   */
  updateMask?: FieldMask<ModelService> | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * update succeeds only if the resource has not changed. Leave unset for an
   * unconditional update. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

/**
 * Request to update a skill. `name` cannot appear in `update_mask`; the skill
 * name is immutable.
 */
export interface UpdateSkillRequest {
  /**
   * The skill with the updated field values. `name` identifies the resource
   * (`skills/{catalog}.{schema}.{skill}`); only fields listed in `update_mask`
   * are applied.
   */
  skill?: Skill | undefined;
  /**
   * Comma-separated list of `skill` fields to update. `comment` is the only
   * field that can be updated.
   */
  updateMask?: FieldMask<Skill> | undefined;
  /**
   * Optimistic concurrency token from the most recent read. When set, the
   * update succeeds only if the resource has not changed. Leave unset for an
   * unconditional update. For REST requests, URL-encode the base64 string
   * returned by the API when setting the `etag` query parameter.
   */
  etag?: Uint8Array | undefined;
}

export const unmarshalCreateMcpServiceRequestSchema: z.ZodType<CreateMcpServiceRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mcp_service_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mcp_service: z
        .lazy(() => unmarshalMcpServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      mcpServiceId: d.mcp_service_id,
      mcpService: d.mcp_service,
    }));

export const unmarshalCreateMcpServiceUserMappedCredentialRequestSchema: z.ZodType<CreateMcpServiceUserMappedCredentialRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      login: z
        .lazy(() => unmarshalMcpServiceUserMappedCredentialLoginSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      login: d.login,
    }));

export const unmarshalCreateModelProviderServiceRequestSchema: z.ZodType<CreateModelProviderServiceRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_provider_service_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_provider_service: z
        .lazy(() => unmarshalModelProviderServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      modelProviderServiceId: d.model_provider_service_id,
      modelProviderService: d.model_provider_service,
    }));

export const unmarshalCreateModelServiceRequestSchema: z.ZodType<CreateModelServiceRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_service_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_service: z
        .lazy(() => unmarshalModelServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      modelServiceId: d.model_service_id,
      modelService: d.model_service,
    }));

export const unmarshalCreateSkillRequestSchema: z.ZodType<CreateSkillRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      skill_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      skill: z
        .lazy(() => unmarshalSkillSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      skillId: d.skill_id,
      skill: d.skill,
    }));

export const unmarshalDeleteMcpServiceRequestSchema: z.ZodType<DeleteMcpServiceRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalDeleteMcpServiceUserMappedCredentialRequestSchema: z.ZodType<DeleteMcpServiceUserMappedCredentialRequest> =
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

export const unmarshalDeleteMcpServiceUserMappedCredentialResponseSchema: z.ZodType<DeleteMcpServiceUserMappedCredentialResponse> =
  z.object({});

export const unmarshalDeleteModelProviderServiceRequestSchema: z.ZodType<DeleteModelProviderServiceRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalDeleteModelServiceRequestSchema: z.ZodType<DeleteModelServiceRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalDeleteSkillRequestSchema: z.ZodType<DeleteSkillRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalFinalizeSkillRequestSchema: z.ZodType<FinalizeSkillRequest> =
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

export const unmarshalGetMcpServiceRequestSchema: z.ZodType<GetMcpServiceRequest> =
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

export const unmarshalGetMcpServiceUserMappedCredentialRequestSchema: z.ZodType<GetMcpServiceUserMappedCredentialRequest> =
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

export const unmarshalGetModelProviderServiceRequestSchema: z.ZodType<GetModelProviderServiceRequest> =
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

export const unmarshalGetModelServiceRequestSchema: z.ZodType<GetModelServiceRequest> =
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

export const unmarshalGetSkillRequestSchema: z.ZodType<GetSkillRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalInferenceTableConfigSchema: z.ZodType<InferenceTableConfig> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_name_prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      disabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      tableNamePrefix: d.table_name_prefix,
      disabled: d.disabled,
      table: d.table,
      isDeleted: d.is_deleted,
    }));

export const unmarshalListMcpServicesRequestSchema: z.ZodType<ListMcpServicesRequest> =
  z
    .object({
      parent: z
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
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
      view: d.view,
    }));

export const unmarshalListMcpServicesResponseSchema: z.ZodType<ListMcpServicesResponse> =
  z
    .object({
      mcp_services: z
        .array(z.lazy(() => unmarshalMcpServiceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      mcpServices: d.mcp_services,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListModelProviderServicesRequestSchema: z.ZodType<ListModelProviderServicesRequest> =
  z
    .object({
      parent: z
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
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
      view: d.view,
    }));

export const unmarshalListModelProviderServicesResponseSchema: z.ZodType<ListModelProviderServicesResponse> =
  z
    .object({
      model_provider_services: z
        .array(z.lazy(() => unmarshalModelProviderServiceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelProviderServices: d.model_provider_services,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListModelServicesRequestSchema: z.ZodType<ListModelServicesRequest> =
  z
    .object({
      parent: z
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
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
      view: d.view,
    }));

export const unmarshalListModelServicesResponseSchema: z.ZodType<ListModelServicesResponse> =
  z
    .object({
      model_services: z
        .array(z.lazy(() => unmarshalModelServiceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelServices: d.model_services,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSkillsRequestSchema: z.ZodType<ListSkillsRequest> = z
  .object({
    parent: z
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
    parent: d.parent,
    pageSize: d.page_size,
    pageToken: d.page_token,
  }));

export const unmarshalListSkillsResponseSchema: z.ZodType<ListSkillsResponse> =
  z
    .object({
      skills: z
        .array(z.lazy(() => unmarshalSkillSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      skills: d.skills,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMcpServiceSchema: z.ZodType<McpService> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    config: z
      .lazy(() => unmarshalMcpServiceConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    effectiveOwner: d.effective_owner,
    metastoreId: d.metastore_id,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    comment: d.comment,
    config: d.config,
    etag: d.etag,
  }));

export const unmarshalMcpServiceConfigSchema: z.ZodType<McpServiceConfig> = z
  .object({
    source_connection: z
      .lazy(() => unmarshalMcpServiceConfig_SourceConnectionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    include_tool_selectors: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    rate_limits: z
      .array(z.lazy(() => unmarshalRateLimitSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    source:
      d.source_connection !== undefined
        ? {
            $case: 'sourceConnection' as const,
            sourceConnection: d.source_connection,
          }
        : undefined,
    includeToolSelectors: d.include_tool_selectors,
    rateLimits: d.rate_limits,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalMcpServiceConfig_SourceConnectionSchema: z.ZodType<McpServiceConfig_SourceConnection> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      isDeleted: d.is_deleted,
      options: d.options,
    }));

export const unmarshalMcpServiceUserMappedCredentialSchema: z.ZodType<McpServiceUserMappedCredential> =
  z
    .object({
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      provisioning_info: z
        .lazy(() => unmarshalProvisioningInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      options: d.options,
      provisioningInfo: d.provisioning_info,
    }));

export const unmarshalMcpServiceUserMappedCredentialLoginSchema: z.ZodType<McpServiceUserMappedCredentialLogin> =
  z
    .object({
      options: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      options: d.options,
    }));

export const unmarshalModelProviderServiceSchema: z.ZodType<ModelProviderService> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      effective_owner: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      updated_by: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalModelProviderServiceConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      effectiveOwner: d.effective_owner,
      metastoreId: d.metastore_id,
      createTime: d.create_time,
      createdBy: d.created_by,
      updateTime: d.update_time,
      updatedBy: d.updated_by,
      comment: d.comment,
      etag: d.etag,
      config: d.config,
    }));

export const unmarshalModelProviderServiceConfigSchema: z.ZodType<ModelProviderServiceConfig> =
  z
    .object({
      provider_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      openai: z
        .lazy(
          () => unmarshalModelProviderServiceConfig_OpenAiProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      azure_openai: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      anthropic: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AnthropicProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      amazon_bedrock: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      custom: z
        .lazy(
          () => unmarshalModelProviderServiceConfig_CustomProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      microsoft_foundry: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      gemini_enterprise: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      bedrock_mantle: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      allow_all_targets: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      targets: z
        .array(
          z.lazy(
            () => unmarshalModelProviderServiceConfig_ModelTargetConfigSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      forward_headers: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      forward_query_parameters: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      forward_unmanaged_paths: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
      inference_table: z
        .lazy(() => unmarshalInferenceTableConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      pricing: z
        .lazy(
          () => unmarshalModelProviderServiceConfig_ProviderPricingConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.openai,
          d.azure_openai,
          d.anthropic,
          d.amazon_bedrock,
          d.custom,
          d.microsoft_foundry,
          d.gemini_enterprise,
          d.bedrock_mantle,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ModelProviderServiceConfig.Provider: multiple oneof members set',
      }
    )
    .transform(d => ({
      providerType: d.provider_type,
      provider:
        d.openai !== undefined
          ? {$case: 'openai' as const, openai: d.openai}
          : d.azure_openai !== undefined
            ? {$case: 'azureOpenai' as const, azureOpenai: d.azure_openai}
            : d.anthropic !== undefined
              ? {$case: 'anthropic' as const, anthropic: d.anthropic}
              : d.amazon_bedrock !== undefined
                ? {
                    $case: 'amazonBedrock' as const,
                    amazonBedrock: d.amazon_bedrock,
                  }
                : d.custom !== undefined
                  ? {$case: 'custom' as const, custom: d.custom}
                  : d.microsoft_foundry !== undefined
                    ? {
                        $case: 'microsoftFoundry' as const,
                        microsoftFoundry: d.microsoft_foundry,
                      }
                    : d.gemini_enterprise !== undefined
                      ? {
                          $case: 'geminiEnterprise' as const,
                          geminiEnterprise: d.gemini_enterprise,
                        }
                      : d.bedrock_mantle !== undefined
                        ? {
                            $case: 'bedrockMantle' as const,
                            bedrockMantle: d.bedrock_mantle,
                          }
                        : undefined,
      allowAllTargets: d.allow_all_targets,
      targets: d.targets,
      forwardHeaders: d.forward_headers,
      forwardQueryParameters: d.forward_query_parameters,
      forwardUnmanagedPaths: d.forward_unmanaged_paths,
      rateLimits: d.rate_limits,
      inferenceTable: d.inference_table,
      pricing: d.pricing,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_AmazonBedrockProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig> =
  z
    .object({
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_credential: z
        .lazy(() => unmarshalModelProviderServiceConfig_ServiceCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      aws_access_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_AwsAccessKeySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.service_credential, d.aws_access_key].filter(v => v !== undefined)
          .length <= 1,
      {
        message:
          'ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig.AuthMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      region: d.region,
      authMode:
        d.service_credential !== undefined
          ? {
              $case: 'serviceCredential' as const,
              serviceCredential: d.service_credential,
            }
          : d.aws_access_key !== undefined
            ? {$case: 'awsAccessKey' as const, awsAccessKey: d.aws_access_key}
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AnthropicProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_AnthropicProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      relayed: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d => [d.direct, d.relayed].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ModelProviderServiceConfig_AnthropicProviderConfig.ProviderMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : d.relayed !== undefined
            ? {$case: 'relayed' as const, relayed: d.relayed}
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_AnthropicProviderDirectConfig> =
  z
    .object({
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema: z.ZodType<ModelProviderServiceConfig_AnthropicProviderRelayedConfig> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AwsAccessKeySchema: z.ZodType<ModelProviderServiceConfig_AwsAccessKey> =
  z
    .object({
      access_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_access_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accessKeyId: d.access_key_id,
      secretAccessKey: d.secret_access_key,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_AzureOpenAiProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig> =
  z
    .object({
      base_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      service_credential: z
        .lazy(() => unmarshalModelProviderServiceConfig_ServiceCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      entra_service_principal: z
        .lazy(
          () => unmarshalModelProviderServiceConfig_EntraServicePrincipalSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.api_key, d.service_credential, d.entra_service_principal].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig.AuthMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      baseUrl: d.base_url,
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : d.service_credential !== undefined
            ? {
                $case: 'serviceCredential' as const,
                serviceCredential: d.service_credential,
              }
            : d.entra_service_principal !== undefined
              ? {
                  $case: 'entraServicePrincipal' as const,
                  entraServicePrincipal: d.entra_service_principal,
                }
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema: z.ZodType<ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth> =
  z
    .object({
      api_key_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      api_key_value: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      apiKeyName: d.api_key_name,
      apiKeyValue: d.api_key_value,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_CustomProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_CustomProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_CustomProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_CustomProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_CustomProviderDirectConfig> =
  z
    .object({
      base_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      header_auth: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d => [d.api_key, d.header_auth].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ModelProviderServiceConfig_CustomProviderDirectConfig.AuthMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      baseUrl: d.base_url,
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : d.header_auth !== undefined
            ? {$case: 'headerAuth' as const, headerAuth: d.header_auth}
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_EntraServicePrincipalSchema: z.ZodType<ModelProviderServiceConfig_EntraServicePrincipal> =
  z
    .object({
      tenant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_secret: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tenantId: d.tenant_id,
      clientId: d.client_id,
      credential:
        d.client_secret !== undefined
          ? {$case: 'clientSecret' as const, clientSecret: d.client_secret}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_GeminiEnterpriseProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig> =
  z
    .object({
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      service_credential: z
        .lazy(() => unmarshalModelProviderServiceConfig_ServiceCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      project_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.api_key, d.service_credential].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig.AuthMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : d.service_credential !== undefined
            ? {
                $case: 'serviceCredential' as const,
                serviceCredential: d.service_credential,
              }
            : undefined,
      projectId: d.project_id,
      region: d.region,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_MicrosoftFoundryProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig> =
  z
    .object({
      base_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      service_credential: z
        .lazy(() => unmarshalModelProviderServiceConfig_ServiceCredentialSchema)
        .nullish()
        .transform(v => v ?? undefined),
      entra_service_principal: z
        .lazy(
          () => unmarshalModelProviderServiceConfig_EntraServicePrincipalSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.api_key, d.service_credential, d.entra_service_principal].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig.AuthMode: multiple oneof members set',
      }
    )
    .transform(d => ({
      baseUrl: d.base_url,
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : d.service_credential !== undefined
            ? {
                $case: 'serviceCredential' as const,
                serviceCredential: d.service_credential,
              }
            : d.entra_service_principal !== undefined
              ? {
                  $case: 'entraServicePrincipal' as const,
                  entraServicePrincipal: d.entra_service_principal,
                }
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_ModelTargetConfigSchema: z.ZodType<ModelProviderServiceConfig_ModelTargetConfig> =
  z
    .object({
      model: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      native_api_types: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_route: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      model: d.model,
      nativeApiTypes: d.native_api_types,
      endpointRoute: d.endpoint_route,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_OpenAiProviderConfigSchema: z.ZodType<ModelProviderServiceConfig_OpenAiProviderConfig> =
  z
    .object({
      direct: z
        .lazy(
          () =>
            unmarshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providerMode:
        d.direct !== undefined
          ? {$case: 'direct' as const, direct: d.direct}
          : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema: z.ZodType<ModelProviderServiceConfig_OpenAiProviderDirectConfig> =
  z
    .object({
      api_key: z
        .lazy(() => unmarshalModelProviderServiceConfig_ProviderSecretSchema)
        .nullish()
        .transform(v => v ?? undefined),
      organization: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      base_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      authMode:
        d.api_key !== undefined
          ? {$case: 'apiKey' as const, apiKey: d.api_key}
          : undefined,
      organization: d.organization,
      baseUrl: d.base_url,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_ProviderPricingConfigSchema: z.ZodType<ModelProviderServiceConfig_ProviderPricingConfig> =
  z
    .object({
      default_discount_basis_points: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      defaultDiscountBasisPoints: d.default_discount_basis_points,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_ProviderSecretSchema: z.ZodType<ModelProviderServiceConfig_ProviderSecret> =
  z
    .object({
      plaintext: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_reference: z
        .lazy(() => unmarshalModelProviderServiceConfig_SecretReferenceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.plaintext, d.secret_reference].filter(v => v !== undefined).length <=
        1,
      {
        message:
          'ModelProviderServiceConfig_ProviderSecret.Value: multiple oneof members set',
      }
    )
    .transform(d => ({
      value:
        d.plaintext !== undefined
          ? {$case: 'plaintext' as const, plaintext: d.plaintext}
          : d.secret_reference !== undefined
            ? {
                $case: 'secretReference' as const,
                secretReference: d.secret_reference,
              }
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_SecretReferenceSchema: z.ZodType<ModelProviderServiceConfig_SecretReference> =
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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelProviderServiceConfig_ServiceCredentialSchema: z.ZodType<ModelProviderServiceConfig_ServiceCredential> =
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

export const unmarshalModelServiceSchema: z.ZodType<ModelService> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    config: z
      .lazy(() => unmarshalModelServiceConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
      .nullish()
      .transform(v => v ?? undefined),
    supported_api_types: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    effectiveOwner: d.effective_owner,
    metastoreId: d.metastore_id,
    createTime: d.create_time,
    createdBy: d.created_by,
    updateTime: d.update_time,
    updatedBy: d.updated_by,
    comment: d.comment,
    config: d.config,
    etag: d.etag,
    supportedApiTypes: d.supported_api_types,
  }));

export const unmarshalModelServiceConfigSchema: z.ZodType<ModelServiceConfig> =
  z
    .object({
      routing: z
        .lazy(() => unmarshalModelServiceConfig_RoutingConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
      inference_table: z
        .lazy(() => unmarshalInferenceTableConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      routing: d.routing,
      rateLimits: d.rate_limits,
      inferenceTable: d.inference_table,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_DestinationConfigSchema: z.ZodType<ModelServiceConfig_DestinationConfig> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      destination_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      traffic_percentage: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      pay_per_token_config: z
        .lazy(() => unmarshalModelServiceConfig_PayPerTokenConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      provisioned_throughput_config: z
        .lazy(
          () => unmarshalModelServiceConfig_ProvisionedThroughputConfigSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
      external_model_config: z
        .lazy(() => unmarshalModelServiceConfig_ExternalModelConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [
          d.pay_per_token_config,
          d.provisioned_throughput_config,
          d.external_model_config,
        ].filter(v => v !== undefined).length <= 1,
      {
        message:
          'ModelServiceConfig_DestinationConfig.TypeConfig: multiple oneof members set',
      }
    )
    .transform(d => ({
      name: d.name,
      destinationType: d.destination_type,
      trafficPercentage: d.traffic_percentage,
      typeConfig:
        d.pay_per_token_config !== undefined
          ? {
              $case: 'payPerTokenConfig' as const,
              payPerTokenConfig: d.pay_per_token_config,
            }
          : d.provisioned_throughput_config !== undefined
            ? {
                $case: 'provisionedThroughputConfig' as const,
                provisionedThroughputConfig: d.provisioned_throughput_config,
              }
            : d.external_model_config !== undefined
              ? {
                  $case: 'externalModelConfig' as const,
                  externalModelConfig: d.external_model_config,
                }
              : undefined,
      isDeleted: d.is_deleted,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_ExternalModelConfigSchema: z.ZodType<ModelServiceConfig_ExternalModelConfig> =
  z
    .object({
      model_provider_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target: z
        .lazy(() => unmarshalModelProviderServiceConfig_ModelTargetConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelProviderService: d.model_provider_service,
      target: d.target,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_FallbackConfigSchema: z.ZodType<ModelServiceConfig_FallbackConfig> =
  z
    .object({
      destinations: z
        .array(
          z.lazy(() => unmarshalModelServiceConfig_DestinationConfigSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destinations: d.destinations,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_PayPerTokenConfigSchema: z.ZodType<ModelServiceConfig_PayPerTokenConfig> =
  z
    .object({
      model: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      model: d.model,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_ProvisionedThroughputConfigSchema: z.ZodType<ModelServiceConfig_ProvisionedThroughputConfig> =
  z
    .object({
      model_serving_endpoint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelServingEndpoint: d.model_serving_endpoint,
      model: d.model,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalModelServiceConfig_RoutingConfigSchema: z.ZodType<ModelServiceConfig_RoutingConfig> =
  z
    .object({
      destinations: z
        .array(
          z.lazy(() => unmarshalModelServiceConfig_DestinationConfigSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      fallback: z
        .lazy(() => unmarshalModelServiceConfig_FallbackConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destinations: d.destinations,
      fallback: d.fallback,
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

export const unmarshalRateLimitSchema: z.ZodType<RateLimit> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    renewal_period: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    principal: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    requests: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    tokens: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    renewalPeriod: d.renewal_period,
    principal: d.principal,
    requests: d.requests,
    tokens: d.tokens,
  }));

export const unmarshalSkillSchema: z.ZodType<Skill> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    bundle_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    etag: z
      .string()
      .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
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
    finalize_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    effective_owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    metastore_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    bundleName: d.bundle_name,
    description: d.description,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
    finalizeTime: d.finalize_time,
    createdBy: d.created_by,
    updatedBy: d.updated_by,
    effectiveOwner: d.effective_owner,
    metastoreId: d.metastore_id,
    comment: d.comment,
  }));

export const unmarshalUpdateMcpServiceRequestSchema: z.ZodType<UpdateMcpServiceRequest> =
  z
    .object({
      mcp_service: z
        .lazy(() => unmarshalMcpServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<McpService>(s, mcpServiceFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      mcpService: d.mcp_service,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateModelProviderServiceRequestSchema: z.ZodType<UpdateModelProviderServiceRequest> =
  z
    .object({
      model_provider_service: z
        .lazy(() => unmarshalModelProviderServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ModelProviderService>(
            s,
            modelProviderServiceFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelProviderService: d.model_provider_service,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateModelServiceRequestSchema: z.ZodType<UpdateModelServiceRequest> =
  z
    .object({
      model_service: z
        .lazy(() => unmarshalModelServiceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ModelService>(s, modelServiceFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelService: d.model_service,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const unmarshalUpdateSkillRequestSchema: z.ZodType<UpdateSkillRequest> =
  z
    .object({
      skill: z
        .lazy(() => unmarshalSkillSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Skill>(s, skillFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .transform(s => Uint8Array.from(atob(s), c => c.charCodeAt(0)))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      skill: d.skill,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const marshalCreateMcpServiceRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    mcpServiceId: z.string().optional(),
    mcpService: z.lazy(() => marshalMcpServiceSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    mcp_service_id: d.mcpServiceId,
    mcp_service: d.mcpService,
  }));

export const marshalCreateMcpServiceUserMappedCredentialRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      login: z
        .lazy(() => marshalMcpServiceUserMappedCredentialLoginSchema)
        .optional(),
    })
    .transform(d => ({
      name: d.name,
      login: d.login,
    }));

export const marshalCreateModelProviderServiceRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    modelProviderServiceId: z.string().optional(),
    modelProviderService: z
      .lazy(() => marshalModelProviderServiceSchema)
      .optional(),
  })
  .transform(d => ({
    parent: d.parent,
    model_provider_service_id: d.modelProviderServiceId,
    model_provider_service: d.modelProviderService,
  }));

export const marshalCreateModelServiceRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    modelServiceId: z.string().optional(),
    modelService: z.lazy(() => marshalModelServiceSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    model_service_id: d.modelServiceId,
    model_service: d.modelService,
  }));

export const marshalCreateSkillRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    skillId: z.string().optional(),
    skill: z.lazy(() => marshalSkillSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    skill_id: d.skillId,
    skill: d.skill,
  }));

export const marshalDeleteMcpServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalDeleteMcpServiceUserMappedCredentialRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalDeleteMcpServiceUserMappedCredentialResponseSchema: z.ZodType =
  z.object({});

export const marshalDeleteModelProviderServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalDeleteModelServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalDeleteSkillRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalFinalizeSkillRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetMcpServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetMcpServiceUserMappedCredentialRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalGetModelProviderServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetModelServiceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSkillRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalInferenceTableConfigSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    tableNamePrefix: z.string().optional(),
    disabled: z.boolean().optional(),
    table: z.string().optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    table_name_prefix: d.tableNamePrefix,
    disabled: d.disabled,
    table: d.table,
    is_deleted: d.isDeleted,
  }));

export const marshalListMcpServicesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
    view: d.view,
  }));

export const marshalListMcpServicesResponseSchema: z.ZodType = z
  .object({
    mcpServices: z.array(z.lazy(() => marshalMcpServiceSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    mcp_services: d.mcpServices,
    next_page_token: d.nextPageToken,
  }));

export const marshalListModelProviderServicesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
    view: d.view,
  }));

export const marshalListModelProviderServicesResponseSchema: z.ZodType = z
  .object({
    modelProviderServices: z
      .array(z.lazy(() => marshalModelProviderServiceSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    model_provider_services: d.modelProviderServices,
    next_page_token: d.nextPageToken,
  }));

export const marshalListModelServicesRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
    view: d.view,
  }));

export const marshalListModelServicesResponseSchema: z.ZodType = z
  .object({
    modelServices: z.array(z.lazy(() => marshalModelServiceSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    model_services: d.modelServices,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSkillsRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListSkillsResponseSchema: z.ZodType = z
  .object({
    skills: z.array(z.lazy(() => marshalSkillSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    skills: d.skills,
    next_page_token: d.nextPageToken,
  }));

export const marshalMcpServiceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    effectiveOwner: z.string().optional(),
    metastoreId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    comment: z.string().optional(),
    config: z.lazy(() => marshalMcpServiceConfigSchema).optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    effective_owner: d.effectiveOwner,
    metastore_id: d.metastoreId,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    comment: d.comment,
    config: d.config,
    etag: d.etag,
  }));

export const marshalMcpServiceConfigSchema: z.ZodType = z
  .object({
    source: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('sourceConnection'),
          sourceConnection: z.lazy(
            () => marshalMcpServiceConfig_SourceConnectionSchema
          ),
        }),
      ])
      .optional(),
    includeToolSelectors: z.array(z.string()).optional(),
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
  })
  .transform(d => ({
    ...(d.source?.$case === 'sourceConnection' && {
      source_connection: d.source.sourceConnection,
    }),
    include_tool_selectors: d.includeToolSelectors,
    rate_limits: d.rateLimits,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalMcpServiceConfig_SourceConnectionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    isDeleted: z.boolean().optional(),
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    is_deleted: d.isDeleted,
    options: d.options,
  }));

export const marshalMcpServiceUserMappedCredentialSchema: z.ZodType = z
  .object({
    options: z.record(z.string(), z.string()).optional(),
    provisioningInfo: z.lazy(() => marshalProvisioningInfoSchema).optional(),
  })
  .transform(d => ({
    options: d.options,
    provisioning_info: d.provisioningInfo,
  }));

export const marshalMcpServiceUserMappedCredentialLoginSchema: z.ZodType = z
  .object({
    options: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    options: d.options,
  }));

export const marshalModelProviderServiceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    effectiveOwner: z.string().optional(),
    metastoreId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    comment: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    config: z.lazy(() => marshalModelProviderServiceConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    effective_owner: d.effectiveOwner,
    metastore_id: d.metastoreId,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    comment: d.comment,
    etag: d.etag,
    config: d.config,
  }));

export const marshalModelProviderServiceConfigSchema: z.ZodType = z
  .object({
    providerType: z.string().optional(),
    provider: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('openai'),
          openai: z.lazy(
            () => marshalModelProviderServiceConfig_OpenAiProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('azureOpenai'),
          azureOpenai: z.lazy(
            () =>
              marshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('anthropic'),
          anthropic: z.lazy(
            () =>
              marshalModelProviderServiceConfig_AnthropicProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('amazonBedrock'),
          amazonBedrock: z.lazy(
            () =>
              marshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('custom'),
          custom: z.lazy(
            () => marshalModelProviderServiceConfig_CustomProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('microsoftFoundry'),
          microsoftFoundry: z.lazy(
            () =>
              marshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('geminiEnterprise'),
          geminiEnterprise: z.lazy(
            () =>
              marshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('bedrockMantle'),
          bedrockMantle: z.lazy(
            () =>
              marshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema
          ),
        }),
      ])
      .optional(),
    allowAllTargets: z.boolean().optional(),
    targets: z
      .array(
        z.lazy(() => marshalModelProviderServiceConfig_ModelTargetConfigSchema)
      )
      .optional(),
    forwardHeaders: z.boolean().optional(),
    forwardQueryParameters: z.boolean().optional(),
    forwardUnmanagedPaths: z.boolean().optional(),
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
    inferenceTable: z.lazy(() => marshalInferenceTableConfigSchema).optional(),
    pricing: z
      .lazy(() => marshalModelProviderServiceConfig_ProviderPricingConfigSchema)
      .optional(),
  })
  .transform(d => ({
    provider_type: d.providerType,
    ...(d.provider?.$case === 'openai' && {openai: d.provider.openai}),
    ...(d.provider?.$case === 'azureOpenai' && {
      azure_openai: d.provider.azureOpenai,
    }),
    ...(d.provider?.$case === 'anthropic' && {anthropic: d.provider.anthropic}),
    ...(d.provider?.$case === 'amazonBedrock' && {
      amazon_bedrock: d.provider.amazonBedrock,
    }),
    ...(d.provider?.$case === 'custom' && {custom: d.provider.custom}),
    ...(d.provider?.$case === 'microsoftFoundry' && {
      microsoft_foundry: d.provider.microsoftFoundry,
    }),
    ...(d.provider?.$case === 'geminiEnterprise' && {
      gemini_enterprise: d.provider.geminiEnterprise,
    }),
    ...(d.provider?.$case === 'bedrockMantle' && {
      bedrock_mantle: d.provider.bedrockMantle,
    }),
    allow_all_targets: d.allowAllTargets,
    targets: d.targets,
    forward_headers: d.forwardHeaders,
    forward_query_parameters: d.forwardQueryParameters,
    forward_unmanaged_paths: d.forwardUnmanagedPaths,
    rate_limits: d.rateLimits,
    inference_table: d.inferenceTable,
    pricing: d.pricing,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      region: z.string().optional(),
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('serviceCredential'),
            serviceCredential: z.lazy(
              () => marshalModelProviderServiceConfig_ServiceCredentialSchema
            ),
          }),
          z.object({
            $case: z.literal('awsAccessKey'),
            awsAccessKey: z.lazy(
              () => marshalModelProviderServiceConfig_AwsAccessKeySchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      region: d.region,
      ...(d.authMode?.$case === 'serviceCredential' && {
        service_credential: d.authMode.serviceCredential,
      }),
      ...(d.authMode?.$case === 'awsAccessKey' && {
        aws_access_key: d.authMode.awsAccessKey,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AnthropicProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema
            ),
          }),
          z.object({
            $case: z.literal('relayed'),
            relayed: z.lazy(
              () =>
                marshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
      ...(d.providerMode?.$case === 'relayed' && {
        relayed: d.providerMode.relayed,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema: z.ZodType =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AwsAccessKeySchema: z.ZodType = z
  .object({
    accessKeyId: z.string().optional(),
    secretAccessKey: z
      .lazy(() => marshalModelProviderServiceConfig_ProviderSecretSchema)
      .optional(),
  })
  .transform(d => ({
    access_key_id: d.accessKeyId,
    secret_access_key: d.secretAccessKey,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      baseUrl: z.string().optional(),
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
          z.object({
            $case: z.literal('serviceCredential'),
            serviceCredential: z.lazy(
              () => marshalModelProviderServiceConfig_ServiceCredentialSchema
            ),
          }),
          z.object({
            $case: z.literal('entraServicePrincipal'),
            entraServicePrincipal: z.lazy(
              () =>
                marshalModelProviderServiceConfig_EntraServicePrincipalSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      base_url: d.baseUrl,
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
      ...(d.authMode?.$case === 'serviceCredential' && {
        service_credential: d.authMode.serviceCredential,
      }),
      ...(d.authMode?.$case === 'entraServicePrincipal' && {
        entra_service_principal: d.authMode.entraServicePrincipal,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema: z.ZodType =
  z
    .object({
      apiKeyName: z.string().optional(),
      apiKeyValue: z
        .lazy(() => marshalModelProviderServiceConfig_ProviderSecretSchema)
        .optional(),
    })
    .transform(d => ({
      api_key_name: d.apiKeyName,
      api_key_value: d.apiKeyValue,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_CustomProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_CustomProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_CustomProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      baseUrl: z.string().optional(),
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
          z.object({
            $case: z.literal('headerAuth'),
            headerAuth: z.lazy(
              () =>
                marshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      base_url: d.baseUrl,
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
      ...(d.authMode?.$case === 'headerAuth' && {
        header_auth: d.authMode.headerAuth,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_EntraServicePrincipalSchema: z.ZodType =
  z
    .object({
      tenantId: z.string().optional(),
      clientId: z.string().optional(),
      credential: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('clientSecret'),
            clientSecret: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      tenant_id: d.tenantId,
      client_id: d.clientId,
      ...(d.credential?.$case === 'clientSecret' && {
        client_secret: d.credential.clientSecret,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
          z.object({
            $case: z.literal('serviceCredential'),
            serviceCredential: z.lazy(
              () => marshalModelProviderServiceConfig_ServiceCredentialSchema
            ),
          }),
        ])
        .optional(),
      projectId: z.string().optional(),
      region: z.string().optional(),
    })
    .transform(d => ({
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
      ...(d.authMode?.$case === 'serviceCredential' && {
        service_credential: d.authMode.serviceCredential,
      }),
      project_id: d.projectId,
      region: d.region,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      baseUrl: z.string().optional(),
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
          z.object({
            $case: z.literal('serviceCredential'),
            serviceCredential: z.lazy(
              () => marshalModelProviderServiceConfig_ServiceCredentialSchema
            ),
          }),
          z.object({
            $case: z.literal('entraServicePrincipal'),
            entraServicePrincipal: z.lazy(
              () =>
                marshalModelProviderServiceConfig_EntraServicePrincipalSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      base_url: d.baseUrl,
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
      ...(d.authMode?.$case === 'serviceCredential' && {
        service_credential: d.authMode.serviceCredential,
      }),
      ...(d.authMode?.$case === 'entraServicePrincipal' && {
        entra_service_principal: d.authMode.entraServicePrincipal,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_ModelTargetConfigSchema: z.ZodType =
  z
    .object({
      model: z.string().optional(),
      nativeApiTypes: z.array(z.string()).optional(),
      endpointRoute: z.string().optional(),
    })
    .transform(d => ({
      model: d.model,
      native_api_types: d.nativeApiTypes,
      endpoint_route: d.endpointRoute,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_OpenAiProviderConfigSchema: z.ZodType =
  z
    .object({
      providerMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('direct'),
            direct: z.lazy(
              () =>
                marshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.providerMode?.$case === 'direct' && {
        direct: d.providerMode.direct,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema: z.ZodType =
  z
    .object({
      authMode: z
        .discriminatedUnion('$case', [
          z.object({
            $case: z.literal('apiKey'),
            apiKey: z.lazy(
              () => marshalModelProviderServiceConfig_ProviderSecretSchema
            ),
          }),
        ])
        .optional(),
      organization: z.string().optional(),
      baseUrl: z.string().optional(),
    })
    .transform(d => ({
      ...(d.authMode?.$case === 'apiKey' && {api_key: d.authMode.apiKey}),
      organization: d.organization,
      base_url: d.baseUrl,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_ProviderPricingConfigSchema: z.ZodType =
  z
    .object({
      defaultDiscountBasisPoints: z.number().int().optional(),
    })
    .transform(d => ({
      default_discount_basis_points: d.defaultDiscountBasisPoints,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_ProviderSecretSchema: z.ZodType =
  z
    .object({
      value: z
        .discriminatedUnion('$case', [
          z.object({$case: z.literal('plaintext'), plaintext: z.string()}),
          z.object({
            $case: z.literal('secretReference'),
            secretReference: z.lazy(
              () => marshalModelProviderServiceConfig_SecretReferenceSchema
            ),
          }),
        ])
        .optional(),
    })
    .transform(d => ({
      ...(d.value?.$case === 'plaintext' && {plaintext: d.value.plaintext}),
      ...(d.value?.$case === 'secretReference' && {
        secret_reference: d.value.secretReference,
      }),
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_SecretReferenceSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelProviderServiceConfig_ServiceCredentialSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
    }));

export const marshalModelServiceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    effectiveOwner: z.string().optional(),
    metastoreId: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updatedBy: z.string().optional(),
    comment: z.string().optional(),
    config: z.lazy(() => marshalModelServiceConfigSchema).optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    supportedApiTypes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    effective_owner: d.effectiveOwner,
    metastore_id: d.metastoreId,
    create_time: d.createTime,
    created_by: d.createdBy,
    update_time: d.updateTime,
    updated_by: d.updatedBy,
    comment: d.comment,
    config: d.config,
    etag: d.etag,
    supported_api_types: d.supportedApiTypes,
  }));

export const marshalModelServiceConfigSchema: z.ZodType = z
  .object({
    routing: z
      .lazy(() => marshalModelServiceConfig_RoutingConfigSchema)
      .optional(),
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
    inferenceTable: z.lazy(() => marshalInferenceTableConfigSchema).optional(),
  })
  .transform(d => ({
    routing: d.routing,
    rate_limits: d.rateLimits,
    inference_table: d.inferenceTable,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_DestinationConfigSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    destinationType: z.string().optional(),
    trafficPercentage: z.number().int().optional(),
    typeConfig: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('payPerTokenConfig'),
          payPerTokenConfig: z.lazy(
            () => marshalModelServiceConfig_PayPerTokenConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('provisionedThroughputConfig'),
          provisionedThroughputConfig: z.lazy(
            () => marshalModelServiceConfig_ProvisionedThroughputConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('externalModelConfig'),
          externalModelConfig: z.lazy(
            () => marshalModelServiceConfig_ExternalModelConfigSchema
          ),
        }),
      ])
      .optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    destination_type: d.destinationType,
    traffic_percentage: d.trafficPercentage,
    ...(d.typeConfig?.$case === 'payPerTokenConfig' && {
      pay_per_token_config: d.typeConfig.payPerTokenConfig,
    }),
    ...(d.typeConfig?.$case === 'provisionedThroughputConfig' && {
      provisioned_throughput_config: d.typeConfig.provisionedThroughputConfig,
    }),
    ...(d.typeConfig?.$case === 'externalModelConfig' && {
      external_model_config: d.typeConfig.externalModelConfig,
    }),
    is_deleted: d.isDeleted,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_ExternalModelConfigSchema: z.ZodType = z
  .object({
    modelProviderService: z.string().optional(),
    target: z
      .lazy(() => marshalModelProviderServiceConfig_ModelTargetConfigSchema)
      .optional(),
  })
  .transform(d => ({
    model_provider_service: d.modelProviderService,
    target: d.target,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_FallbackConfigSchema: z.ZodType = z
  .object({
    destinations: z
      .array(z.lazy(() => marshalModelServiceConfig_DestinationConfigSchema))
      .optional(),
  })
  .transform(d => ({
    destinations: d.destinations,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_PayPerTokenConfigSchema: z.ZodType = z
  .object({
    model: z.string().optional(),
  })
  .transform(d => ({
    model: d.model,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_ProvisionedThroughputConfigSchema: z.ZodType =
  z
    .object({
      modelServingEndpoint: z.string().optional(),
      model: z.string().optional(),
    })
    .transform(d => ({
      model_serving_endpoint: d.modelServingEndpoint,
      model: d.model,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalModelServiceConfig_RoutingConfigSchema: z.ZodType = z
  .object({
    destinations: z
      .array(z.lazy(() => marshalModelServiceConfig_DestinationConfigSchema))
      .optional(),
    fallback: z
      .lazy(() => marshalModelServiceConfig_FallbackConfigSchema)
      .optional(),
  })
  .transform(d => ({
    destinations: d.destinations,
    fallback: d.fallback,
  }));

export const marshalProvisioningInfoSchema: z.ZodType = z
  .object({
    state: z.string().optional(),
  })
  .transform(d => ({
    state: d.state,
  }));

export const marshalRateLimitSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    renewalPeriod: z.string().optional(),
    principal: z.string().optional(),
    requests: z.bigint().optional(),
    tokens: z.bigint().optional(),
  })
  .transform(d => ({
    key: d.key,
    renewal_period: d.renewalPeriod,
    principal: d.principal,
    requests: d.requests,
    tokens: d.tokens,
  }));

export const marshalSkillSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    bundleName: z.string().optional(),
    description: z.string().optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    finalizeTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createdBy: z.string().optional(),
    updatedBy: z.string().optional(),
    effectiveOwner: z.string().optional(),
    metastoreId: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    bundle_name: d.bundleName,
    description: d.description,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
    finalize_time: d.finalizeTime,
    created_by: d.createdBy,
    updated_by: d.updatedBy,
    effective_owner: d.effectiveOwner,
    metastore_id: d.metastoreId,
    comment: d.comment,
  }));

export const marshalUpdateMcpServiceRequestSchema: z.ZodType = z
  .object({
    mcpService: z.lazy(() => marshalMcpServiceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    mcp_service: d.mcpService,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateModelProviderServiceRequestSchema: z.ZodType = z
  .object({
    modelProviderService: z
      .lazy(() => marshalModelProviderServiceSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    model_provider_service: d.modelProviderService,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateModelServiceRequestSchema: z.ZodType = z
  .object({
    modelService: z.lazy(() => marshalModelServiceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    model_service: d.modelService,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

export const marshalUpdateSkillRequestSchema: z.ZodType = z
  .object({
    skill: z.lazy(() => marshalSkillSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z
      .any()
      .transform((d: Uint8Array) =>
        btoa(Array.from(d, b => String.fromCharCode(b)).join(''))
      )
      .optional(),
  })
  .transform(d => ({
    skill: d.skill,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

const inferenceTableConfigFieldMaskSchema: FieldMaskSchema = {
  disabled: {wire: 'disabled'},
  isDeleted: {wire: 'is_deleted'},
  parent: {wire: 'parent'},
  table: {wire: 'table'},
  tableNamePrefix: {wire: 'table_name_prefix'},
};

const mcpServiceFieldMaskSchema: FieldMaskSchema = {
  comment: {wire: 'comment'},
  config: {wire: 'config', children: () => mcpServiceConfigFieldMaskSchema},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  effectiveOwner: {wire: 'effective_owner'},
  etag: {wire: 'etag'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function mcpServiceFieldMask(...paths: string[]): FieldMask<McpService> {
  return FieldMask.build<McpService>(paths, mcpServiceFieldMaskSchema);
}

const mcpServiceConfigFieldMaskSchema: FieldMaskSchema = {
  includeToolSelectors: {wire: 'include_tool_selectors'},
  rateLimits: {wire: 'rate_limits'},
  sourceConnection: {
    wire: 'source_connection',
    children: () => mcpServiceConfig_SourceConnectionFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const mcpServiceConfig_SourceConnectionFieldMaskSchema: FieldMaskSchema = {
  isDeleted: {wire: 'is_deleted'},
  name: {wire: 'name'},
  options: {wire: 'options'},
};

const modelProviderServiceFieldMaskSchema: FieldMaskSchema = {
  comment: {wire: 'comment'},
  config: {
    wire: 'config',
    children: () => modelProviderServiceConfigFieldMaskSchema,
  },
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  effectiveOwner: {wire: 'effective_owner'},
  etag: {wire: 'etag'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function modelProviderServiceFieldMask(
  ...paths: string[]
): FieldMask<ModelProviderService> {
  return FieldMask.build<ModelProviderService>(
    paths,
    modelProviderServiceFieldMaskSchema
  );
}

const modelProviderServiceConfigFieldMaskSchema: FieldMaskSchema = {
  allowAllTargets: {wire: 'allow_all_targets'},
  amazonBedrock: {
    wire: 'amazon_bedrock',
    children: () =>
      modelProviderServiceConfig_AmazonBedrockProviderConfigFieldMaskSchema,
  },
  anthropic: {
    wire: 'anthropic',
    children: () =>
      modelProviderServiceConfig_AnthropicProviderConfigFieldMaskSchema,
  },
  azureOpenai: {
    wire: 'azure_openai',
    children: () =>
      modelProviderServiceConfig_AzureOpenAiProviderConfigFieldMaskSchema,
  },
  bedrockMantle: {
    wire: 'bedrock_mantle',
    children: () =>
      modelProviderServiceConfig_AmazonBedrockProviderConfigFieldMaskSchema,
  },
  custom: {
    wire: 'custom',
    children: () =>
      modelProviderServiceConfig_CustomProviderConfigFieldMaskSchema,
  },
  forwardHeaders: {wire: 'forward_headers'},
  forwardQueryParameters: {wire: 'forward_query_parameters'},
  forwardUnmanagedPaths: {wire: 'forward_unmanaged_paths'},
  geminiEnterprise: {
    wire: 'gemini_enterprise',
    children: () =>
      modelProviderServiceConfig_GeminiEnterpriseProviderConfigFieldMaskSchema,
  },
  inferenceTable: {
    wire: 'inference_table',
    children: () => inferenceTableConfigFieldMaskSchema,
  },
  microsoftFoundry: {
    wire: 'microsoft_foundry',
    children: () =>
      modelProviderServiceConfig_MicrosoftFoundryProviderConfigFieldMaskSchema,
  },
  openai: {
    wire: 'openai',
    children: () =>
      modelProviderServiceConfig_OpenAiProviderConfigFieldMaskSchema,
  },
  pricing: {
    wire: 'pricing',
    children: () =>
      modelProviderServiceConfig_ProviderPricingConfigFieldMaskSchema,
  },
  providerType: {wire: 'provider_type'},
  rateLimits: {wire: 'rate_limits'},
  targets: {wire: 'targets'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AmazonBedrockProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_AmazonBedrockProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AmazonBedrockProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    awsAccessKey: {
      wire: 'aws_access_key',
      children: () => modelProviderServiceConfig_AwsAccessKeyFieldMaskSchema,
    },
    region: {wire: 'region'},
    serviceCredential: {
      wire: 'service_credential',
      children: () =>
        modelProviderServiceConfig_ServiceCredentialFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AnthropicProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_AnthropicProviderDirectConfigFieldMaskSchema,
    },
    relayed: {
      wire: 'relayed',
      children: () =>
        modelProviderServiceConfig_AnthropicProviderRelayedConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AnthropicProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AnthropicProviderRelayedConfigFieldMaskSchema: FieldMaskSchema =
  {};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AwsAccessKeyFieldMaskSchema: FieldMaskSchema =
  {
    accessKeyId: {wire: 'access_key_id'},
    secretAccessKey: {
      wire: 'secret_access_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AzureOpenAiProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_AzureOpenAiProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_AzureOpenAiProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    baseUrl: {wire: 'base_url'},
    entraServicePrincipal: {
      wire: 'entra_service_principal',
      children: () =>
        modelProviderServiceConfig_EntraServicePrincipalFieldMaskSchema,
    },
    serviceCredential: {
      wire: 'service_credential',
      children: () =>
        modelProviderServiceConfig_ServiceCredentialFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_CustomProviderApiKeyHeaderAuthFieldMaskSchema: FieldMaskSchema =
  {
    apiKeyName: {wire: 'api_key_name'},
    apiKeyValue: {
      wire: 'api_key_value',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_CustomProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_CustomProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_CustomProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    baseUrl: {wire: 'base_url'},
    headerAuth: {
      wire: 'header_auth',
      children: () =>
        modelProviderServiceConfig_CustomProviderApiKeyHeaderAuthFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_EntraServicePrincipalFieldMaskSchema: FieldMaskSchema =
  {
    clientId: {wire: 'client_id'},
    clientSecret: {
      wire: 'client_secret',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    tenantId: {wire: 'tenant_id'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_GeminiEnterpriseProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    projectId: {wire: 'project_id'},
    region: {wire: 'region'},
    serviceCredential: {
      wire: 'service_credential',
      children: () =>
        modelProviderServiceConfig_ServiceCredentialFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_MicrosoftFoundryProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    baseUrl: {wire: 'base_url'},
    entraServicePrincipal: {
      wire: 'entra_service_principal',
      children: () =>
        modelProviderServiceConfig_EntraServicePrincipalFieldMaskSchema,
    },
    serviceCredential: {
      wire: 'service_credential',
      children: () =>
        modelProviderServiceConfig_ServiceCredentialFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_OpenAiProviderConfigFieldMaskSchema: FieldMaskSchema =
  {
    direct: {
      wire: 'direct',
      children: () =>
        modelProviderServiceConfig_OpenAiProviderDirectConfigFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_OpenAiProviderDirectConfigFieldMaskSchema: FieldMaskSchema =
  {
    apiKey: {
      wire: 'api_key',
      children: () => modelProviderServiceConfig_ProviderSecretFieldMaskSchema,
    },
    baseUrl: {wire: 'base_url'},
    organization: {wire: 'organization'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_ProviderPricingConfigFieldMaskSchema: FieldMaskSchema =
  {
    defaultDiscountBasisPoints: {wire: 'default_discount_basis_points'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_ProviderSecretFieldMaskSchema: FieldMaskSchema =
  {
    plaintext: {wire: 'plaintext'},
    secretReference: {
      wire: 'secret_reference',
      children: () => modelProviderServiceConfig_SecretReferenceFieldMaskSchema,
    },
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_SecretReferenceFieldMaskSchema: FieldMaskSchema =
  {
    name: {wire: 'name'},
  };

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelProviderServiceConfig_ServiceCredentialFieldMaskSchema: FieldMaskSchema =
  {
    name: {wire: 'name'},
  };

const modelServiceFieldMaskSchema: FieldMaskSchema = {
  comment: {wire: 'comment'},
  config: {wire: 'config', children: () => modelServiceConfigFieldMaskSchema},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  effectiveOwner: {wire: 'effective_owner'},
  etag: {wire: 'etag'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  supportedApiTypes: {wire: 'supported_api_types'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function modelServiceFieldMask(
  ...paths: string[]
): FieldMask<ModelService> {
  return FieldMask.build<ModelService>(paths, modelServiceFieldMaskSchema);
}

const modelServiceConfigFieldMaskSchema: FieldMaskSchema = {
  inferenceTable: {
    wire: 'inference_table',
    children: () => inferenceTableConfigFieldMaskSchema,
  },
  rateLimits: {wire: 'rate_limits'},
  routing: {
    wire: 'routing',
    children: () => modelServiceConfig_RoutingConfigFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelServiceConfig_FallbackConfigFieldMaskSchema: FieldMaskSchema = {
  destinations: {wire: 'destinations'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const modelServiceConfig_RoutingConfigFieldMaskSchema: FieldMaskSchema = {
  destinations: {wire: 'destinations'},
  fallback: {
    wire: 'fallback',
    children: () => modelServiceConfig_FallbackConfigFieldMaskSchema,
  },
};

const skillFieldMaskSchema: FieldMaskSchema = {
  bundleName: {wire: 'bundle_name'},
  comment: {wire: 'comment'},
  createTime: {wire: 'create_time'},
  createdBy: {wire: 'created_by'},
  description: {wire: 'description'},
  effectiveOwner: {wire: 'effective_owner'},
  etag: {wire: 'etag'},
  finalizeTime: {wire: 'finalize_time'},
  metastoreId: {wire: 'metastore_id'},
  name: {wire: 'name'},
  updateTime: {wire: 'update_time'},
  updatedBy: {wire: 'updated_by'},
};

export function skillFieldMask(...paths: string[]): FieldMask<Skill> {
  return FieldMask.build<Skill>(paths, skillFieldMaskSchema);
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

/** Converts CreateMcpServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMcpServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMcpServiceRequest): string =>
    jsonBigint.stringify(marshalCreateMcpServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMcpServiceRequest =>
    unmarshalCreateMcpServiceRequestSchema.parse(parseJson(json)),
};

/** Converts CreateMcpServiceUserMappedCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateMcpServiceUserMappedCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateMcpServiceUserMappedCredentialRequest): string =>
    jsonBigint.stringify(
      marshalCreateMcpServiceUserMappedCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateMcpServiceUserMappedCredentialRequest =>
    unmarshalCreateMcpServiceUserMappedCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateModelProviderServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateModelProviderServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateModelProviderServiceRequest): string =>
    jsonBigint.stringify(
      marshalCreateModelProviderServiceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateModelProviderServiceRequest =>
    unmarshalCreateModelProviderServiceRequestSchema.parse(parseJson(json)),
};

/** Converts CreateModelServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateModelServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateModelServiceRequest): string =>
    jsonBigint.stringify(marshalCreateModelServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateModelServiceRequest =>
    unmarshalCreateModelServiceRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSkillRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSkillRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSkillRequest): string =>
    jsonBigint.stringify(marshalCreateSkillRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSkillRequest =>
    unmarshalCreateSkillRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMcpServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMcpServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMcpServiceRequest): string =>
    jsonBigint.stringify(marshalDeleteMcpServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMcpServiceRequest =>
    unmarshalDeleteMcpServiceRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteMcpServiceUserMappedCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMcpServiceUserMappedCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMcpServiceUserMappedCredentialRequest): string =>
    jsonBigint.stringify(
      marshalDeleteMcpServiceUserMappedCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMcpServiceUserMappedCredentialRequest =>
    unmarshalDeleteMcpServiceUserMappedCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteMcpServiceUserMappedCredentialResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteMcpServiceUserMappedCredentialResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteMcpServiceUserMappedCredentialResponse): string =>
    jsonBigint.stringify(
      marshalDeleteMcpServiceUserMappedCredentialResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteMcpServiceUserMappedCredentialResponse =>
    unmarshalDeleteMcpServiceUserMappedCredentialResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteModelProviderServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelProviderServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelProviderServiceRequest): string =>
    jsonBigint.stringify(
      marshalDeleteModelProviderServiceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelProviderServiceRequest =>
    unmarshalDeleteModelProviderServiceRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteModelServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelServiceRequest): string =>
    jsonBigint.stringify(marshalDeleteModelServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelServiceRequest =>
    unmarshalDeleteModelServiceRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSkillRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSkillRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSkillRequest): string =>
    jsonBigint.stringify(marshalDeleteSkillRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSkillRequest =>
    unmarshalDeleteSkillRequestSchema.parse(parseJson(json)),
};

/** Converts FinalizeSkillRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FinalizeSkillRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: FinalizeSkillRequest): string =>
    jsonBigint.stringify(marshalFinalizeSkillRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FinalizeSkillRequest =>
    unmarshalFinalizeSkillRequestSchema.parse(parseJson(json)),
};

/** Converts GetMcpServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMcpServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMcpServiceRequest): string =>
    jsonBigint.stringify(marshalGetMcpServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMcpServiceRequest =>
    unmarshalGetMcpServiceRequestSchema.parse(parseJson(json)),
};

/** Converts GetMcpServiceUserMappedCredentialRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetMcpServiceUserMappedCredentialRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetMcpServiceUserMappedCredentialRequest): string =>
    jsonBigint.stringify(
      marshalGetMcpServiceUserMappedCredentialRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetMcpServiceUserMappedCredentialRequest =>
    unmarshalGetMcpServiceUserMappedCredentialRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetModelProviderServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelProviderServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelProviderServiceRequest): string =>
    jsonBigint.stringify(
      marshalGetModelProviderServiceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelProviderServiceRequest =>
    unmarshalGetModelProviderServiceRequestSchema.parse(parseJson(json)),
};

/** Converts GetModelServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelServiceRequest): string =>
    jsonBigint.stringify(marshalGetModelServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelServiceRequest =>
    unmarshalGetModelServiceRequestSchema.parse(parseJson(json)),
};

/** Converts GetSkillRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSkillRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSkillRequest): string =>
    jsonBigint.stringify(marshalGetSkillRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSkillRequest =>
    unmarshalGetSkillRequestSchema.parse(parseJson(json)),
};

/** Converts InferenceTableConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InferenceTableConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: InferenceTableConfig): string =>
    jsonBigint.stringify(marshalInferenceTableConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InferenceTableConfig =>
    unmarshalInferenceTableConfigSchema.parse(parseJson(json)),
};

/** Converts ListMcpServicesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMcpServicesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMcpServicesRequest): string =>
    jsonBigint.stringify(marshalListMcpServicesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMcpServicesRequest =>
    unmarshalListMcpServicesRequestSchema.parse(parseJson(json)),
};

/** Converts ListMcpServicesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListMcpServicesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListMcpServicesResponse): string =>
    jsonBigint.stringify(marshalListMcpServicesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListMcpServicesResponse =>
    unmarshalListMcpServicesResponseSchema.parse(parseJson(json)),
};

/** Converts ListModelProviderServicesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelProviderServicesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelProviderServicesRequest): string =>
    jsonBigint.stringify(
      marshalListModelProviderServicesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelProviderServicesRequest =>
    unmarshalListModelProviderServicesRequestSchema.parse(parseJson(json)),
};

/** Converts ListModelProviderServicesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelProviderServicesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelProviderServicesResponse): string =>
    jsonBigint.stringify(
      marshalListModelProviderServicesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelProviderServicesResponse =>
    unmarshalListModelProviderServicesResponseSchema.parse(parseJson(json)),
};

/** Converts ListModelServicesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelServicesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelServicesRequest): string =>
    jsonBigint.stringify(marshalListModelServicesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelServicesRequest =>
    unmarshalListModelServicesRequestSchema.parse(parseJson(json)),
};

/** Converts ListModelServicesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListModelServicesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListModelServicesResponse): string =>
    jsonBigint.stringify(marshalListModelServicesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListModelServicesResponse =>
    unmarshalListModelServicesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSkillsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSkillsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSkillsRequest): string =>
    jsonBigint.stringify(marshalListSkillsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSkillsRequest =>
    unmarshalListSkillsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSkillsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSkillsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSkillsResponse): string =>
    jsonBigint.stringify(marshalListSkillsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSkillsResponse =>
    unmarshalListSkillsResponseSchema.parse(parseJson(json)),
};

/** Converts McpService messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const McpService = {
  /** Returns the JSON of the message. */
  toJson: (message: McpService): string =>
    jsonBigint.stringify(marshalMcpServiceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): McpService =>
    unmarshalMcpServiceSchema.parse(parseJson(json)),
};

/** Converts McpServiceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const McpServiceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: McpServiceConfig): string =>
    jsonBigint.stringify(marshalMcpServiceConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): McpServiceConfig =>
    unmarshalMcpServiceConfigSchema.parse(parseJson(json)),
};

/** Converts McpServiceConfig_SourceConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const McpServiceConfig_SourceConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: McpServiceConfig_SourceConnection): string =>
    jsonBigint.stringify(
      marshalMcpServiceConfig_SourceConnectionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): McpServiceConfig_SourceConnection =>
    unmarshalMcpServiceConfig_SourceConnectionSchema.parse(parseJson(json)),
};

/** Converts McpServiceUserMappedCredential messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const McpServiceUserMappedCredential = {
  /** Returns the JSON of the message. */
  toJson: (message: McpServiceUserMappedCredential): string =>
    jsonBigint.stringify(
      marshalMcpServiceUserMappedCredentialSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): McpServiceUserMappedCredential =>
    unmarshalMcpServiceUserMappedCredentialSchema.parse(parseJson(json)),
};

/** Converts McpServiceUserMappedCredentialLogin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const McpServiceUserMappedCredentialLogin = {
  /** Returns the JSON of the message. */
  toJson: (message: McpServiceUserMappedCredentialLogin): string =>
    jsonBigint.stringify(
      marshalMcpServiceUserMappedCredentialLoginSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): McpServiceUserMappedCredentialLogin =>
    unmarshalMcpServiceUserMappedCredentialLoginSchema.parse(parseJson(json)),
};

/** Converts ModelProviderService messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderService = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderService): string =>
    jsonBigint.stringify(marshalModelProviderServiceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderService =>
    unmarshalModelProviderServiceSchema.parse(parseJson(json)),
};

/** Converts ModelProviderServiceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig =>
    unmarshalModelProviderServiceConfigSchema.parse(parseJson(json)),
};

/** Converts ModelProviderServiceConfig_AmazonBedrockProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AmazonBedrockProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AmazonBedrockProviderConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AmazonBedrockProviderConfig =>
    unmarshalModelProviderServiceConfig_AmazonBedrockProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AmazonBedrockProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_AmazonBedrockProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AnthropicProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AnthropicProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AnthropicProviderConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AnthropicProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AnthropicProviderConfig =>
    unmarshalModelProviderServiceConfig_AnthropicProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AnthropicProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AnthropicProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AnthropicProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AnthropicProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_AnthropicProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AnthropicProviderRelayedConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AnthropicProviderRelayedConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AnthropicProviderRelayedConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AnthropicProviderRelayedConfig =>
    unmarshalModelProviderServiceConfig_AnthropicProviderRelayedConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AwsAccessKey messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AwsAccessKey = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_AwsAccessKey): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AwsAccessKeySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_AwsAccessKey =>
    unmarshalModelProviderServiceConfig_AwsAccessKeySchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AzureOpenAiProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AzureOpenAiProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AzureOpenAiProviderConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AzureOpenAiProviderConfig =>
    unmarshalModelProviderServiceConfig_AzureOpenAiProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_AzureOpenAiProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_AzureOpenAiProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_CustomProviderApiKeyHeaderAuth =>
    unmarshalModelProviderServiceConfig_CustomProviderApiKeyHeaderAuthSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_CustomProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_CustomProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_CustomProviderConfig): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_CustomProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_CustomProviderConfig =>
    unmarshalModelProviderServiceConfig_CustomProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_CustomProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_CustomProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_CustomProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_CustomProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_CustomProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_CustomProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_EntraServicePrincipal messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_EntraServicePrincipal = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_EntraServicePrincipal): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_EntraServicePrincipalSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_EntraServicePrincipal =>
    unmarshalModelProviderServiceConfig_EntraServicePrincipalSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_GeminiEnterpriseProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_GeminiEnterpriseProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_GeminiEnterpriseProviderConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_GeminiEnterpriseProviderConfig =>
    unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_GeminiEnterpriseProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_MicrosoftFoundryProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_MicrosoftFoundryProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_MicrosoftFoundryProviderConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_MicrosoftFoundryProviderConfig =>
    unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_MicrosoftFoundryProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_ModelTargetConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_ModelTargetConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_ModelTargetConfig): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_ModelTargetConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_ModelTargetConfig =>
    unmarshalModelProviderServiceConfig_ModelTargetConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_OpenAiProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_OpenAiProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_OpenAiProviderConfig): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_OpenAiProviderConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_OpenAiProviderConfig =>
    unmarshalModelProviderServiceConfig_OpenAiProviderConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_OpenAiProviderDirectConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_OpenAiProviderDirectConfig = {
  /** Returns the JSON of the message. */
  toJson: (
    message: ModelProviderServiceConfig_OpenAiProviderDirectConfig
  ): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): ModelProviderServiceConfig_OpenAiProviderDirectConfig =>
    unmarshalModelProviderServiceConfig_OpenAiProviderDirectConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_ProviderPricingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_ProviderPricingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_ProviderPricingConfig): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_ProviderPricingConfigSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_ProviderPricingConfig =>
    unmarshalModelProviderServiceConfig_ProviderPricingConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_ProviderSecret messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_ProviderSecret = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_ProviderSecret): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_ProviderSecretSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_ProviderSecret =>
    unmarshalModelProviderServiceConfig_ProviderSecretSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_SecretReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_SecretReference = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_SecretReference): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_SecretReferenceSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_SecretReference =>
    unmarshalModelProviderServiceConfig_SecretReferenceSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelProviderServiceConfig_ServiceCredential messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelProviderServiceConfig_ServiceCredential = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelProviderServiceConfig_ServiceCredential): string =>
    jsonBigint.stringify(
      marshalModelProviderServiceConfig_ServiceCredentialSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelProviderServiceConfig_ServiceCredential =>
    unmarshalModelProviderServiceConfig_ServiceCredentialSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelService messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelService = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelService): string =>
    jsonBigint.stringify(marshalModelServiceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelService =>
    unmarshalModelServiceSchema.parse(parseJson(json)),
};

/** Converts ModelServiceConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig): string =>
    jsonBigint.stringify(marshalModelServiceConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig =>
    unmarshalModelServiceConfigSchema.parse(parseJson(json)),
};

/** Converts ModelServiceConfig_DestinationConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_DestinationConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_DestinationConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_DestinationConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_DestinationConfig =>
    unmarshalModelServiceConfig_DestinationConfigSchema.parse(parseJson(json)),
};

/** Converts ModelServiceConfig_ExternalModelConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_ExternalModelConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_ExternalModelConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_ExternalModelConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_ExternalModelConfig =>
    unmarshalModelServiceConfig_ExternalModelConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelServiceConfig_FallbackConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_FallbackConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_FallbackConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_FallbackConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_FallbackConfig =>
    unmarshalModelServiceConfig_FallbackConfigSchema.parse(parseJson(json)),
};

/** Converts ModelServiceConfig_PayPerTokenConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_PayPerTokenConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_PayPerTokenConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_PayPerTokenConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_PayPerTokenConfig =>
    unmarshalModelServiceConfig_PayPerTokenConfigSchema.parse(parseJson(json)),
};

/** Converts ModelServiceConfig_ProvisionedThroughputConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_ProvisionedThroughputConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_ProvisionedThroughputConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_ProvisionedThroughputConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_ProvisionedThroughputConfig =>
    unmarshalModelServiceConfig_ProvisionedThroughputConfigSchema.parse(
      parseJson(json)
    ),
};

/** Converts ModelServiceConfig_RoutingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelServiceConfig_RoutingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelServiceConfig_RoutingConfig): string =>
    jsonBigint.stringify(
      marshalModelServiceConfig_RoutingConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelServiceConfig_RoutingConfig =>
    unmarshalModelServiceConfig_RoutingConfigSchema.parse(parseJson(json)),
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

/** Converts RateLimit messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RateLimit = {
  /** Returns the JSON of the message. */
  toJson: (message: RateLimit): string =>
    jsonBigint.stringify(marshalRateLimitSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RateLimit =>
    unmarshalRateLimitSchema.parse(parseJson(json)),
};

/** Converts Skill messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Skill = {
  /** Returns the JSON of the message. */
  toJson: (message: Skill): string =>
    jsonBigint.stringify(marshalSkillSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Skill =>
    unmarshalSkillSchema.parse(parseJson(json)),
};

/** Converts UpdateMcpServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateMcpServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateMcpServiceRequest): string =>
    jsonBigint.stringify(marshalUpdateMcpServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateMcpServiceRequest =>
    unmarshalUpdateMcpServiceRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateModelProviderServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateModelProviderServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateModelProviderServiceRequest): string =>
    jsonBigint.stringify(
      marshalUpdateModelProviderServiceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateModelProviderServiceRequest =>
    unmarshalUpdateModelProviderServiceRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateModelServiceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateModelServiceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateModelServiceRequest): string =>
    jsonBigint.stringify(marshalUpdateModelServiceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateModelServiceRequest =>
    unmarshalUpdateModelServiceRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSkillRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSkillRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSkillRequest): string =>
    jsonBigint.stringify(marshalUpdateSkillRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSkillRequest =>
    unmarshalUpdateSkillRequestSchema.parse(parseJson(json)),
};
