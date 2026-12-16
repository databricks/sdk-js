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

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Behavior = {
  BEHAVIOR_UNSPECIFIED: 'BEHAVIOR_UNSPECIFIED',
  NONE: 'NONE',
  BLOCK: 'BLOCK',
  MASK: 'MASK',
} as const;
export type Behavior = (typeof Behavior)[keyof typeof Behavior] | (string & {});

/** The commitment term length for a Provisioned Throughput pool. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CommitmentTerm = {
  /** Default value when no commitment term is specified. */
  COMMITMENT_TERM_UNSPECIFIED: 'COMMITMENT_TERM_UNSPECIFIED',
  /** A one-month commitment term. */
  COMMITMENT_TERM_1_MONTH: 'COMMITMENT_TERM_1_MONTH',
  /** A three-month commitment term. */
  COMMITMENT_TERM_3_MONTHS: 'COMMITMENT_TERM_3_MONTHS',
  /** A one-hour commitment term. */
  COMMITMENT_TERM_1_HOUR: 'COMMITMENT_TERM_1_HOUR',
  /** A twelve-hour commitment term. */
  COMMITMENT_TERM_12_HOURS: 'COMMITMENT_TERM_12_HOURS',
  /** A one-day commitment term. */
  COMMITMENT_TERM_1_DAY: 'COMMITMENT_TERM_1_DAY',
  /** A one-week commitment term. */
  COMMITMENT_TERM_1_WEEK: 'COMMITMENT_TERM_1_WEEK',
  /** A six-month commitment term. */
  COMMITMENT_TERM_6_MONTHS: 'COMMITMENT_TERM_6_MONTHS',
  /** A one-year commitment term. */
  COMMITMENT_TERM_1_YEAR: 'COMMITMENT_TERM_1_YEAR',
} as const;
export type CommitmentTerm =
  | (typeof CommitmentTerm)[keyof typeof CommitmentTerm]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServedModelDeploymentState = {
  DEPLOYMENT_UNKNOWN: 'DEPLOYMENT_UNKNOWN',
  DEPLOYMENT_CREATING: 'DEPLOYMENT_CREATING',
  DEPLOYMENT_RECOVERING: 'DEPLOYMENT_RECOVERING',
  DEPLOYMENT_READY: 'DEPLOYMENT_READY',
  DEPLOYMENT_FAILED: 'DEPLOYMENT_FAILED',
  DEPLOYMENT_ABORTED: 'DEPLOYMENT_ABORTED',
  DEPLOYMENT_STOPPED: 'DEPLOYMENT_STOPPED',
} as const;
export type ServedModelDeploymentState =
  | (typeof ServedModelDeploymentState)[keyof typeof ServedModelDeploymentState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServingEndpointDetailedPermissionLevel = {
  CAN_MANAGE: 'CAN_MANAGE',
  CAN_QUERY: 'CAN_QUERY',
  CAN_VIEW: 'CAN_VIEW',
} as const;
export type ServingEndpointDetailedPermissionLevel =
  | (typeof ServingEndpointDetailedPermissionLevel)[keyof typeof ServingEndpointDetailedPermissionLevel]
  | (string & {});

/**
 * A telemetry signal that a serving endpoint can export to Unity Catalog. Use these values to
 * select which signals the endpoint exports.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TelemetryFeature = {
  /** Application logs emitted by the served model, exported to the logs table. */
  TELEMETRY_FEATURE_LOGS: 'TELEMETRY_FEATURE_LOGS',
  /** Request traces (spans), exported to the traces table. */
  TELEMETRY_FEATURE_TRACES: 'TELEMETRY_FEATURE_TRACES',
  /** Endpoint metrics, exported to the metrics table. */
  TELEMETRY_FEATURE_METRICS: 'TELEMETRY_FEATURE_METRICS',
  /** Request and response payloads, logged to the endpoint's inference table. */
  TELEMETRY_FEATURE_INFERENCE_TABLE: 'TELEMETRY_FEATURE_INFERENCE_TABLE',
} as const;
export type TelemetryFeature =
  | (typeof TelemetryFeature)[keyof typeof TelemetryFeature]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ExternalFunctionRequest_HttpMethod = {
  HTTP_METHOD_UNSPECIFIED: 'HTTP_METHOD_UNSPECIFIED',
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
  PATCH: 'PATCH',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ExternalFunctionRequest_HttpMethod =
  | (typeof ExternalFunctionRequest_HttpMethod)[keyof typeof ExternalFunctionRequest_HttpMethod]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const InferenceEndpointState_ConfigUpdateState = {
  CONFIG_UPDATE_STATE_UNSPECIFIED: 'CONFIG_UPDATE_STATE_UNSPECIFIED',
  NOT_UPDATING: 'NOT_UPDATING',
  IN_PROGRESS: 'IN_PROGRESS',
  UPDATE_FAILED: 'UPDATE_FAILED',
  UPDATE_CANCELED: 'UPDATE_CANCELED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type InferenceEndpointState_ConfigUpdateState =
  | (typeof InferenceEndpointState_ConfigUpdateState)[keyof typeof InferenceEndpointState_ConfigUpdateState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const InferenceEndpointState_ReadyState = {
  READY_STATE_UNSPECIFIED: 'READY_STATE_UNSPECIFIED',
  READY: 'READY',
  NOT_READY: 'NOT_READY',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type InferenceEndpointState_ReadyState =
  | (typeof InferenceEndpointState_ReadyState)[keyof typeof InferenceEndpointState_ReadyState]
  | (string & {});

export interface Ai21LabsConfig {
  /**
   * The <Databricks> secret key reference for an AI21 Labs API key. If you
   * prefer to paste your API key directly, see `ai21labs_api_key_plaintext`.
   * You must provide an API key using one of the following fields:
   * `ai21labs_api_key` or `ai21labs_api_key_plaintext`.
   */
  ai21labsApiKey?: string | undefined;
  /**
   * An AI21 Labs API key provided as a plaintext string. If you prefer to
   * reference your key using Databricks Secrets, see `ai21labs_api_key`. You
   * must provide an API key using one of the following fields:
   * `ai21labs_api_key` or `ai21labs_api_key_plaintext`.
   */
  ai21labsApiKeyPlaintext?: string | undefined;
}

export interface AiGatewayConfig {
  /**
   * Configuration to enable usage tracking using system tables.
   * These tables allow you to monitor operational usage on endpoints and their associated costs.
   */
  usageTrackingConfig?: UsageTrackingConfig | undefined;
  /**
   * Configuration for payload logging using inference tables.
   * Use these tables to monitor and audit data being sent to and received from model APIs and to improve model quality.
   */
  inferenceTableConfig?: InferenceTableConfig | undefined;
  /** Configuration for rate limits which can be set to limit endpoint traffic. */
  rateLimits?: AiGatewayRateLimit[] | undefined;
  /** Configuration for AI Guardrails to prevent unwanted data and unsafe data in requests and responses. */
  guardrails?: AiGuardrails | undefined;
  /**
   * Configuration for traffic fallback which auto fallbacks to other served entities if the request to a served
   * entity fails with certain error codes, to increase availability.
   */
  fallbackConfig?: FallbackConfig | undefined;
}

export interface AiGatewayRateLimit {
  /** Used to specify how many calls are allowed for a key within the renewal_period. */
  calls?: bigint | undefined;
  /**
   * Key field for a rate limit. Currently, 'user', 'user_group, 'service_principal', and 'endpoint' are supported,
   * with 'endpoint' being the default if not specified.
   */
  key?: string | undefined;
  /** Renewal period field for a rate limit. Currently, only 'minute' is supported. */
  renewalPeriod?: string | undefined;
  /** Principal field for a user, user group, or service principal to apply rate limiting to. Accepts a user email, group name, or service principal application ID. */
  principal?: string | undefined;
  /** Used to specify how many tokens are allowed for a key within the renewal_period. */
  tokens?: bigint | undefined;
}

export interface AiGuardrailParameters {
  /** Indicates whether the safety filter is enabled. */
  safety?: boolean | undefined;
  /** Configuration for guardrail PII filter. */
  pii?: PiiSettings | undefined;
  /**
   * The list of allowed topics.
   * Given a chat request, this guardrail flags the request if its topic is not in the allowed topics.
   */
  validTopics?: string[] | undefined;
  /**
   * List of invalid keywords.
   * AI guardrail uses keyword or string matching to decide if the keyword exists in the request or response content.
   */
  invalidKeywords?: string[] | undefined;
}

export interface AiGuardrails {
  /** Configuration for input guardrail filters. */
  input?: AiGuardrailParameters | undefined;
  /** Configuration for output guardrail filters. */
  output?: AiGuardrailParameters | undefined;
}

export interface AmazonBedrockConfig {
  /** The AWS region to use. Bedrock has to be enabled there. */
  awsRegion?: string | undefined;
  /**
   * The <Databricks> secret key reference for an AWS access key ID with
   * permissions to interact with Bedrock services. If you prefer to paste
   * your API key directly, see `aws_access_key_id_plaintext`. You must provide an API
   * key using one of the following fields: `aws_access_key_id` or
   * `aws_access_key_id_plaintext`.
   */
  awsAccessKeyId?: string | undefined;
  /**
   * The <Databricks> secret key reference for an AWS secret access key paired
   * with the access key ID, with permissions to interact with Bedrock
   * services. If you prefer to paste your API key directly, see
   * `aws_secret_access_key_plaintext`. You must provide an API key using one
   * of the following fields: `aws_secret_access_key` or
   * `aws_secret_access_key_plaintext`.
   */
  awsSecretAccessKey?: string | undefined;
  /**
   * The underlying provider in Amazon Bedrock. Supported values (case
   * insensitive) include: Anthropic, Cohere, AI21Labs, Amazon.
   */
  bedrockProvider?: string | undefined;
  /**
   * An AWS access key ID with permissions to interact with Bedrock services
   * provided as a plaintext string. If you prefer to reference your key using
   * Databricks Secrets, see `aws_access_key_id`. You must provide an API key
   * using one of the following fields: `aws_access_key_id` or
   * `aws_access_key_id_plaintext`.
   */
  awsAccessKeyIdPlaintext?: string | undefined;
  /**
   * An AWS secret access key paired with the access key ID, with permissions
   * to interact with Bedrock services provided as a plaintext string. If you
   * prefer to reference your key using Databricks Secrets, see
   * `aws_secret_access_key`. You must provide an API key using one of the
   * following fields: `aws_secret_access_key` or
   * `aws_secret_access_key_plaintext`.
   */
  awsSecretAccessKeyPlaintext?: string | undefined;
  /**
   * ARN of the instance profile that the external model will use to access AWS resources.
   * You must authenticate using an instance profile or access keys.
   * If you prefer to authenticate using access keys, see `aws_access_key_id`,
   * `aws_access_key_id_plaintext`, `aws_secret_access_key` and `aws_secret_access_key_plaintext`.
   */
  instanceProfileArn?: string | undefined;
  /**
   * The name of the Unity Catalog service credential that the external model uses to access AWS
   * resources.
   */
  ucServiceCredentialName?: string | undefined;
}

export interface AnthropicConfig {
  /**
   * The <Databricks> secret key reference for an Anthropic API key. If you
   * prefer to paste your API key directly, see `anthropic_api_key_plaintext`.
   * You must provide an API key using one of the following fields:
   * `anthropic_api_key` or `anthropic_api_key_plaintext`.
   */
  anthropicApiKey?: string | undefined;
  /**
   * The Anthropic API key provided as a plaintext string. If you prefer to
   * reference your key using Databricks Secrets, see `anthropic_api_key`. You
   * must provide an API key using one of the following fields:
   * `anthropic_api_key` or `anthropic_api_key_plaintext`.
   */
  anthropicApiKeyPlaintext?: string | undefined;
}

export interface ApiKeyAuth {
  /** The name of the API key parameter used for authentication. */
  key?: string | undefined;
  /**
   * The <Databricks> secret key reference for an API Key.
   * If you prefer to paste your token directly, see `value_plaintext`.
   */
  value?: string | undefined;
  /**
   * The API Key provided as a plaintext string. If you prefer to reference your
   * token using Databricks Secrets, see `value`.
   */
  valuePlaintext?: string | undefined;
}

/**
 * Deprecated: legacy inference table configuration. Please use AI Gateway inference tables instead.
 * See https://docs.databricks.com/aws/en/ai-gateway/inference-tables.
 */
export interface AutoCaptureConfig {
  /** The name of the catalog in Unity Catalog. NOTE: On update, you cannot change the catalog name if the inference table is already enabled. */
  catalogName?: string | undefined;
  /** The name of the schema in Unity Catalog. NOTE: On update, you cannot change the schema name if the inference table is already enabled. */
  schemaName?: string | undefined;
  /** The prefix of the table in Unity Catalog. NOTE: On update, you cannot change the prefix name if the inference table is already enabled. */
  tableNamePrefix?: string | undefined;
  /** The state of the inference table. */
  state?: AutoCaptureState | undefined;
  /** Indicates whether the inference table is enabled. */
  enabled?: boolean | undefined;
}

export interface AutoCaptureState {
  /** The payload table that stores the logged requests and responses. */
  payloadTable?: PayloadTable | undefined;
}

export interface BearerTokenAuth {
  /**
   * The <Databricks> secret key reference for a token.
   * If you prefer to paste your token directly, see `token_plaintext`.
   */
  token?: string | undefined;
  /**
   * The token provided as a plaintext string. If you prefer to reference your
   * token using Databricks Secrets, see `token`.
   */
  tokenPlaintext?: string | undefined;
}

export interface CohereConfig {
  /**
   * The <Databricks> secret key reference for a Cohere API key. If you prefer
   * to paste your API key directly, see `cohere_api_key_plaintext`. You must
   * provide an API key using one of the following fields: `cohere_api_key` or
   * `cohere_api_key_plaintext`.
   */
  cohereApiKey?: string | undefined;
  /**
   * The Cohere API key provided as a plaintext string. If you prefer to
   * reference your key using Databricks Secrets, see `cohere_api_key`. You
   * must provide an API key using one of the following fields:
   * `cohere_api_key` or `cohere_api_key_plaintext`.
   */
  cohereApiKeyPlaintext?: string | undefined;
  /**
   * This is an optional field to provide a customized base URL for the Cohere
   * API. If left unspecified, the standard Cohere base URL is used.
   */
  cohereApiBase?: string | undefined;
}

export interface CreateInferenceEndpointRequest {
  /**
   * The name of the serving endpoint. This field is required and must be unique across a <Workspace>.
   * An endpoint name can consist of alphanumeric characters, dashes, and underscores.
   */
  name?: string | undefined;
  /** The core config of the serving endpoint. */
  config?: EndpointCoreConfig | undefined;
  /** Tags to be attached to the serving endpoint and automatically propagated to billing logs. */
  tags?: EndpointTag[] | undefined;
  /** Enable route optimization for the serving endpoint. */
  routeOptimized?: boolean | undefined;
  /** Rate limits to be applied to the serving endpoint. NOTE: this field is deprecated, please use AI Gateway to manage rate limits. */
  rateLimits?: RateLimit[] | undefined;
  /** The AI Gateway configuration for the serving endpoint. NOTE: External model, provisioned throughput, and pay-per-token endpoints are fully supported; agent endpoints currently only support inference tables. */
  aiGateway?: AiGatewayConfig | undefined;
  /** The budget policy to be applied to the serving endpoint. */
  budgetPolicyId?: string | undefined;
  /** Email notification settings. */
  emailNotifications?: EmailNotifications | undefined;
  /** The description of the serving endpoint. */
  description?: string | undefined;
  /** Configuration for persisting endpoint telemetry (logs, traces, and metrics) to Unity Catalog tables. */
  telemetryConfig?: TelemetryConfig | undefined;
}

export interface CreatePtEndpointRequest {
  /**
   * The name of the serving endpoint. This field is required and must be unique across a <Workspace>.
   * An endpoint name can consist of alphanumeric characters, dashes, and underscores.
   */
  name?: string | undefined;
  /** The core config of the serving endpoint. */
  config?: PtEndpointCoreConfig | undefined;
  /** Tags to be attached to the serving endpoint and automatically propagated to billing logs. */
  tags?: EndpointTag[] | undefined;
  /** The AI Gateway configuration for the serving endpoint. */
  aiGateway?: AiGatewayConfig | undefined;
  /** The budget policy associated with the endpoint. */
  budgetPolicyId?: string | undefined;
  /** Email notification settings. */
  emailNotifications?: EmailNotifications | undefined;
}

/** Configs needed to create a custom provider model route. */
export interface CustomProviderConfig {
  /** This is a field to provide the URL of the custom provider API. */
  customProviderUrl?: string | undefined;
  /**
   * This is a field to provide bearer token authentication for the custom provider API.
   * You can only specify one authentication method.
   */
  bearerTokenAuth?: BearerTokenAuth | undefined;
  /**
   * This is a field to provide API key authentication for the custom provider API.
   * You can only specify one authentication method.
   */
  apiKeyAuth?: ApiKeyAuth | undefined;
}

/** Details necessary to query this object's API through the DataPlane APIs. */
export interface DataPlaneInfo {
  /** The URL of the endpoint for this operation in the dataplane. */
  endpointUrl?: string | undefined;
  /** Authorization details as a string. */
  authorizationDetails?: string | undefined;
}

export interface DatabricksModelServingConfig {
  /**
   * The <Databricks> secret key reference for a Databricks API token that
   * corresponds to a user or service principal with Can Query access to the
   * model serving endpoint pointed to by this external model. If you prefer
   * to paste your API key directly, see `databricks_api_token_plaintext`. You
   * must provide an API key using one of the following fields:
   * `databricks_api_token` or `databricks_api_token_plaintext`.
   */
  databricksApiToken?: string | undefined;
  /**
   * The URL of the <Databricks> workspace containing the model serving endpoint
   * pointed to by this external model.
   */
  databricksWorkspaceUrl?: string | undefined;
  /**
   * The Databricks API token that corresponds to a user or service principal
   * with Can Query access to the model serving endpoint pointed to by this
   * external model provided as a plaintext string. If you prefer to reference
   * your key using Databricks Secrets, see `databricks_api_token`. You must
   * provide an API key using one of the following fields:
   * `databricks_api_token` or `databricks_api_token_plaintext`.
   */
  databricksApiTokenPlaintext?: string | undefined;
}

export interface DeleteInferenceEndpointRequest {
  /** The name of the serving endpoint to delete. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteInferenceEndpointResponse {}

export interface EmailNotifications {
  /** A list of email addresses to be notified when an endpoint successfully updates its configuration or state. */
  onUpdateSuccess?: string[] | undefined;
  /** A list of email addresses to be notified when an endpoint fails to update its configuration or state. */
  onUpdateFailure?: string[] | undefined;
}

export interface EndpointCoreConfig {
  /** The list of served entities under the serving endpoint config. */
  servedEntities?: ServedModel[] | undefined;
  /** (Deprecated, use served_entities instead) The list of served models under the serving endpoint config. */
  servedModels?: ServedModel[] | undefined;
  /** The traffic configuration associated with the serving endpoint config. */
  trafficConfig?: TrafficConfig | undefined;
  /**
   * Configuration for legacy Inference Tables which automatically log requests and responses to Unity
   * Catalog.
   * Deprecated: please use AI Gateway inference tables instead. See
   * https://docs.databricks.com/aws/en/ai-gateway/inference-tables.
   */
  autoCaptureConfig?: AutoCaptureConfig | undefined;
}

export interface EndpointCoreConfigOutput {
  /** The config version that the serving endpoint is currently serving. */
  configVersion?: bigint | undefined;
  /** The list of served entities under the serving endpoint config. */
  servedEntities?: ServedModel[] | undefined;
  /** (Deprecated, use served_entities instead) The list of served models under the serving endpoint config. */
  servedModels?: ServedModel[] | undefined;
  /** The traffic configuration associated with the serving endpoint config. */
  trafficConfig?: TrafficConfig | undefined;
  /**
   * Configuration for legacy Inference Tables which automatically log requests and responses to Unity
   * Catalog.
   * Deprecated: please use AI Gateway inference tables instead. See
   * https://docs.databricks.com/aws/en/ai-gateway/inference-tables.
   */
  autoCaptureConfig?: AutoCaptureConfig | undefined;
}

export interface EndpointCoreConfigSummary {
  /** The list of served entities under the serving endpoint config. */
  servedEntities?: ServedModelLite[] | undefined;
  /** (Deprecated, use served_entities instead) The list of served models under the serving endpoint config. */
  servedModels?: ServedModelLite[] | undefined;
}

export interface EndpointTag {
  /** Key field for a serving endpoint tag. */
  key?: string | undefined;
  /** Optional value field for a serving endpoint tag. */
  value?: string | undefined;
}

/**
 * *
 * Proto version of com.databricks.rpc.HttpOverRpcResponse.
 *
 * This message can be specially handled in UnaryRpcService with JettyRPC when the advanced feature
 * CustomHandlingForHttpOverRpcProtoResponse is enabled - bypass the RPC serializer and populate
 * HTTP status, response headers and response body from the proto message directly.
 *
 * Don't add/modify the fields before being aware of the implications.
 */
export interface ExportMetricsResponse {
  contents?: ReadableStream | undefined;
}

/** Simple Proto message for testing */
export interface ExternalFunctionRequest {
  /** The connection name to use. This is required to identify the external connection. */
  connectionName?: string | undefined;
  /** The HTTP method to use (e.g., 'GET', 'POST'). */
  method?: ExternalFunctionRequest_HttpMethod | undefined;
  /** The relative path for the API endpoint. This is required. */
  path?: string | undefined;
  /** The JSON payload to send in the request body. */
  json?: string | undefined;
  /** Additional headers for the request. If not provided, only auth headers from connections would be passed. */
  headers?: string | undefined;
  /** Query parameters for the request. */
  params?: string | undefined;
  /**
   * Optional subdomain to prepend to the connection URL's host. If provided, this will be
   * added as a prefix to the connection URL's host. For example, if the connection URL is
   * `https://api.example.com/v1` and `sub_domain` is `"custom"`, the resulting URL will be
   * `https://custom.api.example.com/v1`.
   */
  subDomain?: string | undefined;
}

export interface ExternalFunctionResponse {
  contents?: ReadableStream | undefined;
}

export interface ExternalModel {
  /** The name of the provider for the external model. Currently, the supported providers are 'ai21labs', 'anthropic', 'amazon-bedrock', 'cohere', 'databricks-model-serving', 'google-cloud-vertex-ai', 'openai', 'palm', and 'custom'. */
  provider?: string | undefined;
  /** The name of the external model. */
  name?: string | undefined;
  /** The task type of the external model. */
  task?: string | undefined;
  /** external model config. The config corresponding to the provider will be used. */
  config?:
    | {
        $case: 'ai21labsConfig';
        /** AI21Labs Config. Only required if the provider is 'ai21labs'. */
        ai21labsConfig: Ai21LabsConfig;
      }
    | {
        $case: 'anthropicConfig';
        /** Anthropic Config. Only required if the provider is 'anthropic'. */
        anthropicConfig: AnthropicConfig;
      }
    | {
        $case: 'amazonBedrockConfig';
        /** Amazon Bedrock Config. Only required if the provider is 'amazon-bedrock'. */
        amazonBedrockConfig: AmazonBedrockConfig;
      }
    | {
        $case: 'cohereConfig';
        /** Cohere Config. Only required if the provider is 'cohere'. */
        cohereConfig: CohereConfig;
      }
    | {
        $case: 'googleCloudVertexAiConfig';
        /** Google Cloud Vertex AI Config. Only required if the provider is 'google-cloud-vertex-ai'. */
        googleCloudVertexAiConfig: GoogleCloudVertexAiConfig;
      }
    | {
        $case: 'databricksModelServingConfig';
        /** Databricks Model Serving Config. Only required if the provider is 'databricks-model-serving'. */
        databricksModelServingConfig: DatabricksModelServingConfig;
      }
    | {
        $case: 'openaiConfig';
        /** OpenAI Config. Only required if the provider is 'openai'. */
        openaiConfig: OpenAiConfig;
      }
    | {
        $case: 'palmConfig';
        /** PaLM Config. Only required if the provider is 'palm'. */
        palmConfig: PaLmConfig;
      }
    | {
        $case: 'customProviderConfig';
        /** Custom Provider Config. Only required if the provider is 'custom'. */
        customProviderConfig: CustomProviderConfig;
      }
    | undefined;
}

export interface FallbackConfig {
  /**
   * Whether to enable traffic fallback. When a served entity in the serving endpoint returns specific error
   * codes (e.g. 500), the request will automatically be round-robin attempted with other served entities in the same
   * endpoint, following the order of served entity list, until a successful response is returned.
   * If all attempts fail, return the last response with the error code.
   */
  enabled?: boolean | undefined;
}

/** All fields are not sensitive as they are hard-coded in the system and made available to customers. */
export interface FoundationModel {
  /** The name of the foundation model. */
  name?: string | undefined;
  /** The human-readable display name of the foundation model. */
  displayName?: string | undefined;
  /** The URL of the Databricks documentation page for the foundation model. */
  docs?: string | undefined;
  /** A description of the foundation model. */
  description?: string | undefined;
}

export interface GetExportEndpointMetricsRequest {
  /** The name of the serving endpoint to retrieve metrics for. This field is required. */
  name?: string | undefined;
}

export interface GetInferenceEndpointRequest {
  /** The name of the serving endpoint. This field is required. */
  name?: string | undefined;
}

export interface GetInferenceEndpointSchemaRequest {
  /** The name of the serving endpoint that the served model belongs to. This field is required. */
  name?: string | undefined;
}

/** The top level proto message that represents an OpenAPI 3.0 document. */
export interface GetOpenApiResponse {
  contents?: ReadableStream | undefined;
}

export interface GetServedModelBuildLogsRequest {
  /** The name of the serving endpoint that the served model belongs to. This field is required. */
  name?: string | undefined;
  /** The name of the served model that build logs will be retrieved for. This field is required. */
  servedModelName?: string | undefined;
}

export interface GetServedModelBuildLogsResponse {
  /** The logs associated with building the served entity's environment. */
  logs?: string | undefined;
}

export interface GetServedModelLogsRequest {
  /** The name of the serving endpoint that the served model belongs to. This field is required. */
  name?: string | undefined;
  /** The name of the served model that logs will be retrieved for. This field is required. */
  servedModelName?: string | undefined;
}

export interface GetServedModelLogsResponse {
  /** The most recent log lines of the model server processing invocation requests. */
  logs?: string | undefined;
}

export interface GoogleCloudVertexAiConfig {
  /**
   * The <Databricks> secret key reference for a private key for the service
   * account which has access to the Google Cloud Vertex AI Service. See [Best
   * practices for managing service account keys]. If you prefer to paste your
   * API key directly, see `private_key_plaintext`. You must provide an API
   * key using one of the following fields: `private_key` or
   * `private_key_plaintext`
   *
   * [Best practices for managing service account keys]: https://cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys
   */
  privateKey?: string | undefined;
  /**
   * This is the Google Cloud project id that the service account is
   * associated with.
   */
  projectId?: string | undefined;
  /**
   * This is the region for the Google Cloud Vertex AI Service. See [supported
   * regions] for more details. Some models are only available in specific
   * regions.
   *
   * [supported regions]: https://cloud.google.com/vertex-ai/docs/general/locations
   */
  region?: string | undefined;
  /**
   * The private key for the service account which has access to the Google
   * Cloud Vertex AI Service provided as a plaintext secret. See [Best
   * practices for managing service account keys]. If you prefer to reference
   * your key using Databricks Secrets, see `private_key`. You must provide an
   * API key using one of the following fields: `private_key` or
   * `private_key_plaintext`.
   *
   * [Best practices for managing service account keys]: https://cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys
   */
  privateKeyPlaintext?: string | undefined;
}

export interface InferenceEndpoint {
  /** The name of the serving endpoint. */
  name?: string | undefined;
  /** The email of the user who created the serving endpoint. */
  creator?: string | undefined;
  /** The timestamp when the endpoint was created, in milliseconds since the Unix epoch. */
  creationTimestamp?: bigint | undefined;
  /** The timestamp when the endpoint was last updated by a user, in milliseconds since the Unix epoch. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** Information corresponding to the state of the serving endpoint. */
  state?: InferenceEndpointState | undefined;
  /** The config that is currently being served by the endpoint. */
  config?: EndpointCoreConfigSummary | undefined;
  /** Tags attached to the serving endpoint. */
  tags?: EndpointTag[] | undefined;
  /** System-generated ID of the endpoint, included to be used by the Permissions API. */
  id?: string | undefined;
  /** The task type of the serving endpoint. */
  task?: string | undefined;
  /** The AI Gateway configuration for the serving endpoint. NOTE: External model, provisioned throughput, and pay-per-token endpoints are fully supported; agent endpoints currently only support inference tables. */
  aiGateway?: AiGatewayConfig | undefined;
  /** The budget policy associated with the endpoint. */
  budgetPolicyId?: string | undefined;
  /** Description of the endpoint */
  description?: string | undefined;
  /** The usage policy associated with serving endpoint. */
  usagePolicyId?: string | undefined;
  /** Telemetry configuration for the endpoint, including inference-table payload logging. */
  telemetryConfig?: TelemetryConfig | undefined;
}

export interface InferenceEndpointDetailed {
  /** The name of the serving endpoint. */
  name?: string | undefined;
  /** The email of the user who created the serving endpoint. */
  creator?: string | undefined;
  /** The timestamp when the endpoint was created, in milliseconds since the Unix epoch. */
  creationTimestamp?: bigint | undefined;
  /** The timestamp when the endpoint was last updated by a user, in milliseconds since the Unix epoch. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** Information corresponding to the state of the serving endpoint. */
  state?: InferenceEndpointState | undefined;
  /** The config that is currently being served by the endpoint. */
  config?: EndpointCoreConfigOutput | undefined;
  /** The config that the endpoint is attempting to update to. */
  pendingConfig?: PendingConfig | undefined;
  /** System-generated ID of the endpoint. This is used to refer to the endpoint in the Permissions API */
  id?: string | undefined;
  /** The permission level of the principal making the request. */
  permissionLevel?: ServingEndpointDetailedPermissionLevel | undefined;
  /** Tags attached to the serving endpoint. */
  tags?: EndpointTag[] | undefined;
  /** The task type of the serving endpoint. */
  task?: string | undefined;
  /** Boolean representing if route optimization has been enabled for the endpoint */
  routeOptimized?: boolean | undefined;
  /** Endpoint invocation url if route optimization is enabled for endpoint */
  endpointUrl?: string | undefined;
  /** Information required to query DataPlane APIs. */
  dataPlaneInfo?: ModelDataPlaneInfo | undefined;
  /** The AI Gateway configuration for the serving endpoint. NOTE: External model, provisioned throughput, and pay-per-token endpoints are fully supported; agent endpoints currently only support inference tables. */
  aiGateway?: AiGatewayConfig | undefined;
  /** The budget policy associated with the endpoint. */
  budgetPolicyId?: string | undefined;
  /** Email notification settings. */
  emailNotifications?: EmailNotifications | undefined;
  /** Description of the serving endpoint. */
  description?: string | undefined;
  /** Telemetry configuration for the endpoint, including inference-table payload logging. */
  telemetryConfig?: TelemetryConfig | undefined;
}

export interface InferenceEndpointState {
  /**
   * The state of an endpoint, indicating whether or not the endpoint is queryable. An endpoint is READY if all of
   * the served entities in its active configuration are ready. If any of the actively served entities are in a
   * non-ready state, the endpoint state will be NOT_READY.
   */
  ready?: InferenceEndpointState_ReadyState | undefined;
  /**
   * The state of an endpoint's config update. This informs the user if the pending_config is in progress, if the
   * update failed, or if there is no update in progress. Note that if the endpoint's config_update state value is
   * IN_PROGRESS, another update can not be made until the update completes or fails.
   */
  configUpdate?: InferenceEndpointState_ConfigUpdateState | undefined;
}

export interface InferenceTableConfig {
  /**
   * The name of the catalog in Unity Catalog. Required when enabling inference tables.
   * NOTE: On update, you have to disable inference table first in order to change the catalog name.
   */
  catalogName?: string | undefined;
  /**
   * The name of the schema in Unity Catalog. Required when enabling inference tables.
   * NOTE: On update, you have to disable inference table first in order to change the schema name.
   */
  schemaName?: string | undefined;
  /**
   * The prefix of the table in Unity Catalog.
   * NOTE: On update, you have to disable inference table first in order to change the prefix name.
   */
  tableNamePrefix?: string | undefined;
  /** Indicates whether the inference table is enabled. */
  enabled?: boolean | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListInferenceEndpointsRequest {}

export interface ListInferenceEndpointsResponse {
  /** The list of endpoints. */
  endpoints?: InferenceEndpoint[] | undefined;
}

/** A representation of all DataPlaneInfo for operations that can be done on a model through Data Plane APIs. */
export interface ModelDataPlaneInfo {
  /** Information required to query DataPlane API 'query' endpoint. */
  queryInfo?: DataPlaneInfo | undefined;
}

/** Configs needed to create an OpenAI model route. */
export interface OpenAiConfig {
  /**
   * The <Databricks> secret key reference for an OpenAI API key using the
   * OpenAI or Azure service. If you prefer to paste your API key directly,
   * see `openai_api_key_plaintext`. You must provide an API key using one of
   * the following fields: `openai_api_key` or `openai_api_key_plaintext`.
   */
  openaiApiKey?: string | undefined;
  /**
   * This is an optional field to specify the type of OpenAI API to use. For
   * Azure OpenAI, this field is required, and adjust this parameter to
   * represent the preferred security access validation protocol. For access
   * token validation, use azure. For authentication using Azure Active
   * Directory (Azure AD) use, azuread.
   */
  openaiApiType?: string | undefined;
  /**
   * This is a field to provide a customized base URl for the OpenAI API. For
   * Azure OpenAI, this field is required, and is the base URL for the Azure
   * OpenAI API service provided by Azure. For other OpenAI API types, this
   * field is optional, and if left unspecified, the standard OpenAI base URL
   * is used.
   */
  openaiApiBase?: string | undefined;
  /**
   * This is an optional field to specify the OpenAI API version. For Azure
   * OpenAI, this field is required, and is the version of the Azure OpenAI
   * service to utilize, specified by a date.
   */
  openaiApiVersion?: string | undefined;
  /**
   * This field is only required for Azure OpenAI and is the name of the
   * deployment resource for the Azure OpenAI service.
   */
  openaiDeploymentName?: string | undefined;
  /**
   * This is an optional field to specify the organization in OpenAI or Azure
   * OpenAI.
   */
  openaiOrganization?: string | undefined;
  /**
   * This field is only required for Azure AD OpenAI and is the Microsoft
   * Entra Tenant ID.
   */
  microsoftEntraTenantId?: string | undefined;
  /**
   * This field is only required for Azure AD OpenAI and is the Microsoft
   * Entra Client ID.
   */
  microsoftEntraClientId?: string | undefined;
  /**
   * The <Databricks> secret key reference for a client secret used for
   * Microsoft Entra ID authentication. If you prefer to paste your client
   * secret directly, see `microsoft_entra_client_secret_plaintext`. You must
   * provide an API key using one of the following fields:
   * `microsoft_entra_client_secret` or
   * `microsoft_entra_client_secret_plaintext`.
   */
  microsoftEntraClientSecret?: string | undefined;
  /**
   * The OpenAI API key using the OpenAI or Azure service provided as a
   * plaintext string. If you prefer to reference your key using Databricks
   * Secrets, see `openai_api_key`. You must provide an API key using one of
   * the following fields: `openai_api_key` or `openai_api_key_plaintext`.
   */
  openaiApiKeyPlaintext?: string | undefined;
  /**
   * The client secret used for Microsoft Entra ID authentication provided as
   * a plaintext string. If you prefer to reference your key using Databricks
   * Secrets, see `microsoft_entra_client_secret`. You must provide an API key
   * using one of the following fields: `microsoft_entra_client_secret` or
   * `microsoft_entra_client_secret_plaintext`.
   */
  microsoftEntraClientSecretPlaintext?: string | undefined;
}

export interface PaLmConfig {
  /**
   * The <Databricks> secret key reference for a PaLM API key. If you prefer to
   * paste your API key directly, see `palm_api_key_plaintext`. You must
   * provide an API key using one of the following fields: `palm_api_key` or
   * `palm_api_key_plaintext`.
   */
  palmApiKey?: string | undefined;
  /**
   * The PaLM API key provided as a plaintext string. If you prefer to
   * reference your key using Databricks Secrets, see `palm_api_key`. You must
   * provide an API key using one of the following fields: `palm_api_key` or
   * `palm_api_key_plaintext`.
   */
  palmApiKeyPlaintext?: string | undefined;
}

export interface PatchInferenceEndpointTagsRequest {
  /** The name of the serving endpoint who's tags to patch. This field is required. */
  name?: string | undefined;
  /** List of endpoint tags to add */
  addTags?: EndpointTag[] | undefined;
  /** List of tag keys to delete */
  deleteTags?: string[] | undefined;
}

export interface PatchInferenceEndpointTagsResponse {
  /** The tags attached to the serving endpoint after the update. */
  tags?: EndpointTag[] | undefined;
}

/** Updates the telemetry configuration of a serving endpoint. */
export interface PatchInferenceEndpointTelemetryConfigRequest {
  /** The name of the serving endpoint whose telemetry configuration is being updated. This field is required. */
  name?: string | undefined;
  /**
   * The telemetry configuration to be applied to the serving endpoint.
   * Can specify either a telemetry_profile_id to use an existing profile,
   * or table_names to create a new profile with the specified Unity Catalog tables.
   * If not provided, the telemetry configuration will be removed from the endpoint.
   */
  telemetryConfig?: TelemetryConfig | undefined;
}

export interface PayloadTable {
  /** The name of the payload table within the configured catalog and schema. */
  name?: string | undefined;
  /** The status of the payload table. One of PENDING, READY, FAILED or DISABLED. */
  status?: string | undefined;
  /** More information about the status of the payload table, if available. */
  statusMessage?: string | undefined;
}

export interface PendingConfig {
  /** The list of served entities belonging to the last issued update to the serving endpoint. */
  servedEntities?: ServedModel[] | undefined;
  /** (Deprecated, use served_entities instead) The list of served models belonging to the last issued update to the serving endpoint. */
  servedModels?: ServedModel[] | undefined;
  /** The traffic config defining how invocations to the serving endpoint should be routed. */
  trafficConfig?: TrafficConfig | undefined;
  /** The config version that the serving endpoint is currently serving. */
  configVersion?: number | undefined;
  /** The timestamp when the update to the pending config started, in milliseconds since the Unix epoch. */
  startTime?: bigint | undefined;
  /**
   * Configuration for legacy Inference Tables which automatically log requests and responses to Unity
   * Catalog.
   * Deprecated: please use AI Gateway inference tables instead. See
   * https://docs.databricks.com/aws/en/ai-gateway/inference-tables.
   */
  autoCaptureConfig?: AutoCaptureConfig | undefined;
}

export interface PiiSettings {
  /** Configuration for input guardrail filters. */
  behavior?: Behavior | undefined;
}

export interface PtEndpointCoreConfig {
  /** The list of served entities under the serving endpoint config. */
  servedEntities?: PtServedModel[] | undefined;
  /** The traffic configuration associated with the serving endpoint config. */
  trafficConfig?: TrafficConfig | undefined;
}

export interface PtServedModel {
  /** The name of a served entity. It must be unique across an endpoint. A served entity name can consist of alphanumeric characters, dashes, and underscores. If not specified for an external model, this field defaults to external_model.name, with '.' and ':' replaced with '-', and if not specified for other entities, it defaults to entity_name-entity_version. */
  name?: string | undefined;
  /** The name of the entity to be served. The entity may be a model in the Databricks Model Registry, a model in the Unity Catalog (UC), or a function of type FEATURE_SPEC in the UC. If it is a UC object, the full name of the object should be given in the form of **catalog_name.schema_name.model_name**. */
  entityName?: string | undefined;
  /** The version of the model in Unity Catalog to be served. */
  entityVersion?: string | undefined;
  /**
   * The number of model units to be provisioned. Dedicated inference requires positive capacity and
   * does not support scale-to-zero. It is the fixed capacity, or the minimum capacity when
   * max_provisioned_model_units is set.
   */
  provisionedModelUnits?: bigint | undefined;
  /**
   * Whether burst scaling is enabled. When enabled (default), the endpoint can automatically
   * scale up beyond provisioned capacity to handle traffic spikes. When disabled, the endpoint
   * maintains fixed capacity at provisioned_model_units.
   */
  burstScalingEnabled?: boolean | undefined;
  /**
   * Commitment term to purchase for this served entity; its presence marks the entity as reserved
   * (vs on-demand) PT. Valid on create and on update (purchases a commitment for a scale-up).
   */
  ptTerm?: CommitmentTerm | undefined;
}

export interface PutInferenceEndpointAiGatewayRequest {
  /** The name of the serving endpoint whose AI Gateway is being updated. This field is required. */
  name?: string | undefined;
  /**
   * Configuration to enable usage tracking using system tables.
   * These tables allow you to monitor operational usage on endpoints and their associated costs.
   */
  usageTrackingConfig?: UsageTrackingConfig | undefined;
  /**
   * Configuration for payload logging using inference tables.
   * Use these tables to monitor and audit data being sent to and received from model APIs and to improve model quality.
   */
  inferenceTableConfig?: InferenceTableConfig | undefined;
  /** Configuration for rate limits which can be set to limit endpoint traffic. */
  rateLimits?: AiGatewayRateLimit[] | undefined;
  /** Configuration for AI Guardrails to prevent unwanted data and unsafe data in requests and responses. */
  guardrails?: AiGuardrails | undefined;
  /**
   * Configuration for traffic fallback which auto fallbacks to other served entities if the request to a served
   * entity fails with certain error codes, to increase availability.
   */
  fallbackConfig?: FallbackConfig | undefined;
}

export interface PutInferenceEndpointAiGatewayResponse {
  /**
   * Configuration to enable usage tracking using system tables.
   * These tables allow you to monitor operational usage on endpoints and their associated costs.
   */
  usageTrackingConfig?: UsageTrackingConfig | undefined;
  /**
   * Configuration for payload logging using inference tables.
   * Use these tables to monitor and audit data being sent to and received from model APIs and to improve model quality.
   */
  inferenceTableConfig?: InferenceTableConfig | undefined;
  /** Configuration for rate limits which can be set to limit endpoint traffic. */
  rateLimits?: AiGatewayRateLimit[] | undefined;
  /** Configuration for AI Guardrails to prevent unwanted data and unsafe data in requests and responses. */
  guardrails?: AiGuardrails | undefined;
  /**
   * Configuration for traffic fallback which auto fallbacks to other served entities if the request to a served
   * entity fails with certain error codes, to increase availability.
   */
  fallbackConfig?: FallbackConfig | undefined;
}

export interface PutInferenceEndpointConfigRequest {
  /** The name of the serving endpoint to update. This field is required. */
  name?: string | undefined;
  /** The list of served entities under the serving endpoint config. */
  servedEntities?: ServedModel[] | undefined;
  /** (Deprecated, use served_entities instead) The list of served models under the serving endpoint config. */
  servedModels?: ServedModel[] | undefined;
  /** The traffic configuration associated with the serving endpoint config. */
  trafficConfig?: TrafficConfig | undefined;
  /**
   * Configuration for legacy Inference Tables which automatically log requests and responses to Unity
   * Catalog.
   * Deprecated: please use AI Gateway inference tables instead. See
   * https://docs.databricks.com/aws/en/ai-gateway/inference-tables.
   */
  autoCaptureConfig?: AutoCaptureConfig | undefined;
}

export interface PutInferenceEndpointRateLimitsRequest {
  /** The name of the serving endpoint whose rate limits are being updated. This field is required. */
  name?: string | undefined;
  /** The list of endpoint rate limits. */
  rateLimits?: RateLimit[] | undefined;
}

export interface PutInferenceEndpointRateLimitsResponse {
  /** The list of endpoint rate limits. */
  rateLimits?: RateLimit[] | undefined;
}

export interface PutPtEndpointConfigRequest {
  /** The name of the pt endpoint to update. This field is required. */
  name?: string | undefined;
  /** The core config of the serving endpoint. */
  config?: PtEndpointCoreConfig | undefined;
}

export interface RateLimit {
  /** Used to specify how many calls are allowed for a key within the renewal_period. */
  calls?: bigint | undefined;
  /** Key field for a serving endpoint rate limit. Currently, only 'user' and 'endpoint' are supported, with 'endpoint' being the default if not specified. */
  key?: string | undefined;
  /** Renewal period field for a serving endpoint rate limit. Currently, only 'minute' is supported. */
  renewalPeriod?: string | undefined;
}

export interface Route {
  /** The name of the served model this route configures traffic for. */
  servedModelName?: string | undefined;
  /** The percentage of endpoint traffic to send to this route. It must be an integer between 0 and 100 inclusive. */
  trafficPercentage?: number | undefined;
  /** The name of the served entity this route configures traffic for. */
  servedEntityName?: string | undefined;
}

export interface ServedModel {
  /** The name of a served entity. It must be unique across an endpoint. A served entity name can consist of alphanumeric characters, dashes, and underscores. If not specified for an external model, this field defaults to external_model.name, with '.' and ':' replaced with '-', and if not specified for other entities, it defaults to entity_name-entity_version. */
  name?: string | undefined;
  /** The external model to be served. NOTE: Only one of external_model and (entity_name, entity_version, workload_size, workload_type, and scale_to_zero_enabled) can be specified with the latter set being used for custom model serving for a <Databricks> registered model. For an existing endpoint with external_model, it cannot be updated to an endpoint without external_model. If the endpoint is created without external_model, users cannot update it to add external_model later. The task type of all external models within an endpoint must be the same. */
  externalModel?: ExternalModel | undefined;
  /** The name of the entity to be served. The entity may be a model in the Databricks Model Registry, a model in the Unity Catalog (UC), or a function of type FEATURE_SPEC in the UC. If it is a UC object, the full name of the object should be given in the form of **catalog_name.schema_name.model_name**. */
  entityName?: string | undefined;
  /** The version of the model in Databricks Model Registry or Unity Catalog to be served, or empty if the entity is a FEATURE_SPEC function. */
  entityVersion?: string | undefined;
  /** The minimum tokens per second that the endpoint can scale down to. */
  minProvisionedThroughput?: number | undefined;
  /** The maximum tokens per second that the endpoint can scale up to. */
  maxProvisionedThroughput?: number | undefined;
  /** The minimum provisioned concurrency that the endpoint can scale down to. Do not use if workload_size is specified. For GPU workloads, use min_replicas instead. */
  minProvisionedConcurrency?: number | undefined;
  /** The maximum provisioned concurrency that the endpoint can scale up to. Do not use if workload_size is specified. For GPU workloads, use max_replicas instead. */
  maxProvisionedConcurrency?: number | undefined;
  /** The minimum number of replicas (GPU instances serving the model) that a custom model on GPU can scale down to. Defaults to 0, and must be 0 with scale-to-zero. Running replicas can briefly fall below it during startup and recovery. Do not use if workload_size is specified. If provisioned concurrency is also set, it must match. */
  minReplicas?: number | undefined;
  /** The maximum number of replicas (GPU instances serving the model) that a custom model on GPU can scale up to. Running replicas can briefly exceed it during updates. Do not use if workload_size is specified. If provisioned concurrency is also set, it must match. */
  maxReplicas?: number | undefined;
  /** The workload size of the served entity, which sets the range the compute autoscales between. CPU sizes are in provisioned concurrency, where one unit processes one request at a time: "Small" (4 - 4), "Medium" (8 - 16) and "Large" (16 - 64). GPU sizes are in replicas: typically "Small" (1), "Medium" (1 - 4) and "Large" (4 - 8). Additional custom workload sizes can also be used when available in the workspace. If scale-to-zero is enabled, the lower bound is 0. Do not use with provisioned concurrency or replicas. */
  workloadSize?: string | undefined;
  /** The number of model units provisioned. */
  provisionedModelUnits?: bigint | undefined;
  /**
   * Whether burst scaling is enabled. When enabled (default), the endpoint can automatically
   * scale up beyond provisioned capacity to handle traffic spikes. When disabled, the endpoint
   * maintains fixed capacity at provisioned_model_units.
   */
  burstScalingEnabled?: boolean | undefined;
  /** Whether the compute resources for the served entity should scale down to zero. When enabled, the minimum provisioned concurrency or replicas must be 0 or unset. */
  scaleToZeroEnabled?: boolean | undefined;
  /** The name of the model in Databricks Model Registry to be served or, if the model resides in Unity Catalog, the full name of the model in the form of **catalog_name.schema_name.model_name**. */
  modelName?: string | undefined;
  /** The version of the model in Databricks Model Registry or Unity Catalog to be served. */
  modelVersion?: string | undefined;
  /** An object containing a set of optional, user-specified environment variable key-value pairs used for serving this entity. Note: this is an experimental feature and subject to change. Example entity environment variables that refer to <Databricks> secrets: `{"OPENAI_API_KEY": "{{secrets/my_scope/my_key}}", "DATABRICKS_TOKEN": "{{secrets/my_scope2/my_key2}}"}` */
  environmentVars?: Record<string, string> | undefined;
  /** ARN of the instance profile that the served entity uses to access AWS resources. */
  instanceProfileArn?: string | undefined;
  /** The foundation model that is served. Present for served entities that serve a Databricks-hosted foundation model. */
  foundationModel?: FoundationModel | undefined;
  /** Information corresponding to the state of the served entity. */
  state?: ServedModelState | undefined;
  /** The email of the user who created the served entity. */
  creator?: string | undefined;
  /** The timestamp when the served entity was created, in milliseconds since the Unix epoch. */
  creationTimestamp?: bigint | undefined;
}

export interface ServedModelLite {
  /** The name of the served entity. */
  name?: string | undefined;
  /** The name of the model in Databricks Model Registry to be served or, if the model resides in Unity Catalog, the full name of the model in the form of **catalog_name.schema_name.model_name**. */
  modelName?: string | undefined;
  /** The name of the entity to be served. The entity may be a model in the Databricks Model Registry, a model in the Unity Catalog (UC), or a function of type FEATURE_SPEC in the UC. If it is a UC object, the full name of the object is given in the form of **catalog_name.schema_name.model_name**. */
  entityName?: string | undefined;
  /** The version of the model in Databricks Model Registry or Unity Catalog to be served. */
  modelVersion?: string | undefined;
  /** The version of the model in Databricks Model Registry or Unity Catalog to be served, or empty if the entity is a FEATURE_SPEC function. */
  entityVersion?: string | undefined;
  /** The external model that is served. NOTE: Only one of external_model, foundation_model, and (entity_name, entity_version) is returned based on the endpoint type. */
  externalModel?: ExternalModel | undefined;
  /** The foundation model that is served. NOTE: Only one of foundation_model, external_model, and (entity_name, entity_version) is returned based on the endpoint type. */
  foundationModel?: FoundationModel | undefined;
}

export interface ServedModelState {
  /** The state of the deployment of the served entity. DEPLOYMENT_CREATING indicates that the served entity is not ready yet because the deployment is still being created (for example, the container image is building or the model server is starting for the first time). DEPLOYMENT_RECOVERING indicates that the served entity was previously ready but no longer is and is attempting to recover. DEPLOYMENT_READY indicates that the served entity is ready to receive traffic. DEPLOYMENT_FAILED indicates that there was an error bringing up the served entity (for example, the container image build failed or the model server failed to start due to a model loading error). DEPLOYMENT_ABORTED indicates that the deployment was terminated, likely due to a failure in bringing up another served entity under the same endpoint and config version. */
  deployment?: ServedModelDeploymentState | undefined;
  /** More information about the state of the served entity, if available. */
  deploymentStateMessage?: string | undefined;
}

export interface TelemetryConfig {
  telemetryProfile?:
    | {
        $case: 'telemetryProfileId';
        /**
         * The ID of an existing telemetry profile to apply to this endpoint. Provide this to reuse a
         * telemetry profile that has already been created, instead of specifying table_names.
         */
        telemetryProfileId: string;
      }
    | {
        $case: 'tableNames';
        /**
         * The Unity Catalog tables to which endpoint telemetry (logs, traces, and metrics) is exported.
         * Provide this to create a new telemetry profile for the endpoint from the given tables.
         */
        tableNames: UnityCatalogTableNames;
      }
    | undefined;
  /** Configuration for inference table payload logging, including sampling. */
  inferenceTableConfig?: TelemetryInferenceTableConfig | undefined;
  /**
   * The telemetry signals to enable for this endpoint. If empty or omitted, all signals except
   * opt-in ones are enabled; otherwise only the listed signals are enabled.
   */
  enabledTelemetryFeatures?: TelemetryFeature[] | undefined;
}

/** Inference table payload logging configuration */
export interface TelemetryInferenceTableConfig {
  /** Fraction of requests sampled for payload logging, in the range [0.0, 1.0], where 1.0 logs all requests. */
  samplingFraction?: number | undefined;
  /** The full name of the inference table created for this endpoint. */
  name?: string | undefined;
}

export interface TrafficConfig {
  /** The list of routes that define traffic to each served entity. */
  routes?: Route[] | undefined;
}

export interface UnityCatalogTableNames {
  /**
   * The full three-level Unity Catalog name (catalog.schema.table) of the table that receives
   * exported logs.
   */
  logsTable?: string | undefined;
  /**
   * The full three-level Unity Catalog name (catalog.schema.table) of the table that receives
   * exported metrics.
   */
  metricsTable?: string | undefined;
  /**
   * The full three-level Unity Catalog name (catalog.schema.table) of the table that receives
   * exported traces (spans).
   */
  tracesTable?: string | undefined;
  /**
   * The full three-level Unity Catalog name (catalog.schema.table) of the table that receives
   * exported annotations.
   */
  annotationsTable?: string | undefined;
}

export interface UpdateInferenceEndpointNotificationsRequest {
  /** The name of the serving endpoint whose notifications are being updated. This field is required. */
  name?: string | undefined;
  /** The email notification settings to update. Specify email addresses to notify when endpoint state changes occur. */
  emailNotifications?: EmailNotifications | undefined;
}

export interface UpdateInferenceEndpointNotificationsResponse {
  /** The name of the serving endpoint whose notification settings were updated. */
  name?: string | undefined;
  /** The email notification settings now in effect for the serving endpoint. */
  emailNotifications?: EmailNotifications | undefined;
}

export interface UsageTrackingConfig {
  /** Whether to enable usage tracking. */
  enabled?: boolean | undefined;
}

export const unmarshalAi21LabsConfigSchema: z.ZodType<Ai21LabsConfig> = z
  .object({
    ai21labs_api_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ai21labs_api_key_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    ai21labsApiKey: d.ai21labs_api_key,
    ai21labsApiKeyPlaintext: d.ai21labs_api_key_plaintext,
  }));

export const unmarshalAiGatewayConfigSchema: z.ZodType<AiGatewayConfig> = z
  .object({
    usage_tracking_config: z
      .lazy(() => unmarshalUsageTrackingConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    inference_table_config: z
      .lazy(() => unmarshalInferenceTableConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    rate_limits: z
      .array(z.lazy(() => unmarshalAiGatewayRateLimitSchema))
      .nullish()
      .transform(v => v ?? undefined),
    guardrails: z
      .lazy(() => unmarshalAiGuardrailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    fallback_config: z
      .lazy(() => unmarshalFallbackConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    usageTrackingConfig: d.usage_tracking_config,
    inferenceTableConfig: d.inference_table_config,
    rateLimits: d.rate_limits,
    guardrails: d.guardrails,
    fallbackConfig: d.fallback_config,
  }));

export const unmarshalAiGatewayRateLimitSchema: z.ZodType<AiGatewayRateLimit> =
  z
    .object({
      calls: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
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
      tokens: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      calls: d.calls,
      key: d.key,
      renewalPeriod: d.renewal_period,
      principal: d.principal,
      tokens: d.tokens,
    }));

export const unmarshalAiGuardrailParametersSchema: z.ZodType<AiGuardrailParameters> =
  z
    .object({
      safety: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      pii: z
        .lazy(() => unmarshalPiiSettingsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      valid_topics: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      invalid_keywords: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      safety: d.safety,
      pii: d.pii,
      validTopics: d.valid_topics,
      invalidKeywords: d.invalid_keywords,
    }));

export const unmarshalAiGuardrailsSchema: z.ZodType<AiGuardrails> = z
  .object({
    input: z
      .lazy(() => unmarshalAiGuardrailParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
    output: z
      .lazy(() => unmarshalAiGuardrailParametersSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    input: d.input,
    output: d.output,
  }));

export const unmarshalAmazonBedrockConfigSchema: z.ZodType<AmazonBedrockConfig> =
  z
    .object({
      aws_region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_access_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_secret_access_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      bedrock_provider: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_access_key_id_plaintext: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_secret_access_key_plaintext: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      uc_service_credential_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      awsRegion: d.aws_region,
      awsAccessKeyId: d.aws_access_key_id,
      awsSecretAccessKey: d.aws_secret_access_key,
      bedrockProvider: d.bedrock_provider,
      awsAccessKeyIdPlaintext: d.aws_access_key_id_plaintext,
      awsSecretAccessKeyPlaintext: d.aws_secret_access_key_plaintext,
      instanceProfileArn: d.instance_profile_arn,
      ucServiceCredentialName: d.uc_service_credential_name,
    }));

export const unmarshalAnthropicConfigSchema: z.ZodType<AnthropicConfig> = z
  .object({
    anthropic_api_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    anthropic_api_key_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    anthropicApiKey: d.anthropic_api_key,
    anthropicApiKeyPlaintext: d.anthropic_api_key_plaintext,
  }));

export const unmarshalApiKeyAuthSchema: z.ZodType<ApiKeyAuth> = z
  .object({
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    value_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
    valuePlaintext: d.value_plaintext,
  }));

export const unmarshalAutoCaptureConfigSchema: z.ZodType<AutoCaptureConfig> = z
  .object({
    catalog_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    schema_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_name_prefix: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalAutoCaptureStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    catalogName: d.catalog_name,
    schemaName: d.schema_name,
    tableNamePrefix: d.table_name_prefix,
    state: d.state,
    enabled: d.enabled,
  }));

export const unmarshalAutoCaptureStateSchema: z.ZodType<AutoCaptureState> = z
  .object({
    payload_table: z
      .lazy(() => unmarshalPayloadTableSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    payloadTable: d.payload_table,
  }));

export const unmarshalBearerTokenAuthSchema: z.ZodType<BearerTokenAuth> = z
  .object({
    token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    token_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    token: d.token,
    tokenPlaintext: d.token_plaintext,
  }));

export const unmarshalCohereConfigSchema: z.ZodType<CohereConfig> = z
  .object({
    cohere_api_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cohere_api_key_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cohere_api_base: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    cohereApiKey: d.cohere_api_key,
    cohereApiKeyPlaintext: d.cohere_api_key_plaintext,
    cohereApiBase: d.cohere_api_base,
  }));

export const unmarshalCreateInferenceEndpointRequestSchema: z.ZodType<CreateInferenceEndpointRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalEndpointCoreConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalEndpointTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      route_optimized: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
      ai_gateway: z
        .lazy(() => unmarshalAiGatewayConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_notifications: z
        .lazy(() => unmarshalEmailNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      telemetry_config: z
        .lazy(() => unmarshalTelemetryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      config: d.config,
      tags: d.tags,
      routeOptimized: d.route_optimized,
      rateLimits: d.rate_limits,
      aiGateway: d.ai_gateway,
      budgetPolicyId: d.budget_policy_id,
      emailNotifications: d.email_notifications,
      description: d.description,
      telemetryConfig: d.telemetry_config,
    }));

export const unmarshalCreatePtEndpointRequestSchema: z.ZodType<CreatePtEndpointRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalPtEndpointCoreConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalEndpointTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      ai_gateway: z
        .lazy(() => unmarshalAiGatewayConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_notifications: z
        .lazy(() => unmarshalEmailNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      config: d.config,
      tags: d.tags,
      aiGateway: d.ai_gateway,
      budgetPolicyId: d.budget_policy_id,
      emailNotifications: d.email_notifications,
    }));

export const unmarshalCustomProviderConfigSchema: z.ZodType<CustomProviderConfig> =
  z
    .object({
      custom_provider_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      bearer_token_auth: z
        .lazy(() => unmarshalBearerTokenAuthSchema)
        .nullish()
        .transform(v => v ?? undefined),
      api_key_auth: z
        .lazy(() => unmarshalApiKeyAuthSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customProviderUrl: d.custom_provider_url,
      bearerTokenAuth: d.bearer_token_auth,
      apiKeyAuth: d.api_key_auth,
    }));

export const unmarshalDataPlaneInfoSchema: z.ZodType<DataPlaneInfo> = z
  .object({
    endpoint_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    authorization_details: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    endpointUrl: d.endpoint_url,
    authorizationDetails: d.authorization_details,
  }));

export const unmarshalDatabricksModelServingConfigSchema: z.ZodType<DatabricksModelServingConfig> =
  z
    .object({
      databricks_api_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      databricks_workspace_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      databricks_api_token_plaintext: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      databricksApiToken: d.databricks_api_token,
      databricksWorkspaceUrl: d.databricks_workspace_url,
      databricksApiTokenPlaintext: d.databricks_api_token_plaintext,
    }));

export const unmarshalDeleteInferenceEndpointRequestSchema: z.ZodType<DeleteInferenceEndpointRequest> =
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

export const unmarshalDeleteInferenceEndpointResponseSchema: z.ZodType<DeleteInferenceEndpointResponse> =
  z.object({});

export const unmarshalEmailNotificationsSchema: z.ZodType<EmailNotifications> =
  z
    .object({
      on_update_success: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      on_update_failure: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onUpdateSuccess: d.on_update_success,
      onUpdateFailure: d.on_update_failure,
    }));

export const unmarshalEndpointCoreConfigSchema: z.ZodType<EndpointCoreConfig> =
  z
    .object({
      served_entities: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      served_models: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      traffic_config: z
        .lazy(() => unmarshalTrafficConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      auto_capture_config: z
        .lazy(() => unmarshalAutoCaptureConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      servedEntities: d.served_entities,
      servedModels: d.served_models,
      trafficConfig: d.traffic_config,
      autoCaptureConfig: d.auto_capture_config,
    }));

export const unmarshalEndpointCoreConfigOutputSchema: z.ZodType<EndpointCoreConfigOutput> =
  z
    .object({
      config_version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      served_entities: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      served_models: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      traffic_config: z
        .lazy(() => unmarshalTrafficConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      auto_capture_config: z
        .lazy(() => unmarshalAutoCaptureConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      configVersion: d.config_version,
      servedEntities: d.served_entities,
      servedModels: d.served_models,
      trafficConfig: d.traffic_config,
      autoCaptureConfig: d.auto_capture_config,
    }));

export const unmarshalEndpointCoreConfigSummarySchema: z.ZodType<EndpointCoreConfigSummary> =
  z
    .object({
      served_entities: z
        .array(z.lazy(() => unmarshalServedModelLiteSchema))
        .nullish()
        .transform(v => v ?? undefined),
      served_models: z
        .array(z.lazy(() => unmarshalServedModelLiteSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      servedEntities: d.served_entities,
      servedModels: d.served_models,
    }));

export const unmarshalEndpointTagSchema: z.ZodType<EndpointTag> = z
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

export const unmarshalExternalFunctionRequestSchema: z.ZodType<ExternalFunctionRequest> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      method: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      json: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      headers: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      params: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sub_domain: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
      method: d.method,
      path: d.path,
      json: d.json,
      headers: d.headers,
      params: d.params,
      subDomain: d.sub_domain,
    }));

export const unmarshalExternalModelSchema: z.ZodType<ExternalModel> = z
  .object({
    provider: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    task: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ai21labs_config: z
      .lazy(() => unmarshalAi21LabsConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    anthropic_config: z
      .lazy(() => unmarshalAnthropicConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    amazon_bedrock_config: z
      .lazy(() => unmarshalAmazonBedrockConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    cohere_config: z
      .lazy(() => unmarshalCohereConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    google_cloud_vertex_ai_config: z
      .lazy(() => unmarshalGoogleCloudVertexAiConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    databricks_model_serving_config: z
      .lazy(() => unmarshalDatabricksModelServingConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    openai_config: z
      .lazy(() => unmarshalOpenAiConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    palm_config: z
      .lazy(() => unmarshalPaLmConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    custom_provider_config: z
      .lazy(() => unmarshalCustomProviderConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.ai21labs_config,
        d.anthropic_config,
        d.amazon_bedrock_config,
        d.cohere_config,
        d.google_cloud_vertex_ai_config,
        d.databricks_model_serving_config,
        d.openai_config,
        d.palm_config,
        d.custom_provider_config,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'ExternalModel.Config: multiple oneof members set'}
  )
  .transform(d => ({
    provider: d.provider,
    name: d.name,
    task: d.task,
    config:
      d.ai21labs_config !== undefined
        ? {$case: 'ai21labsConfig' as const, ai21labsConfig: d.ai21labs_config}
        : d.anthropic_config !== undefined
          ? {
              $case: 'anthropicConfig' as const,
              anthropicConfig: d.anthropic_config,
            }
          : d.amazon_bedrock_config !== undefined
            ? {
                $case: 'amazonBedrockConfig' as const,
                amazonBedrockConfig: d.amazon_bedrock_config,
              }
            : d.cohere_config !== undefined
              ? {$case: 'cohereConfig' as const, cohereConfig: d.cohere_config}
              : d.google_cloud_vertex_ai_config !== undefined
                ? {
                    $case: 'googleCloudVertexAiConfig' as const,
                    googleCloudVertexAiConfig: d.google_cloud_vertex_ai_config,
                  }
                : d.databricks_model_serving_config !== undefined
                  ? {
                      $case: 'databricksModelServingConfig' as const,
                      databricksModelServingConfig:
                        d.databricks_model_serving_config,
                    }
                  : d.openai_config !== undefined
                    ? {
                        $case: 'openaiConfig' as const,
                        openaiConfig: d.openai_config,
                      }
                    : d.palm_config !== undefined
                      ? {
                          $case: 'palmConfig' as const,
                          palmConfig: d.palm_config,
                        }
                      : d.custom_provider_config !== undefined
                        ? {
                            $case: 'customProviderConfig' as const,
                            customProviderConfig: d.custom_provider_config,
                          }
                        : undefined,
  }));

export const unmarshalFallbackConfigSchema: z.ZodType<FallbackConfig> = z
  .object({
    enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

export const unmarshalFoundationModelSchema: z.ZodType<FoundationModel> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    docs: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    displayName: d.display_name,
    docs: d.docs,
    description: d.description,
  }));

export const unmarshalGetExportEndpointMetricsRequestSchema: z.ZodType<GetExportEndpointMetricsRequest> =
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

export const unmarshalGetInferenceEndpointRequestSchema: z.ZodType<GetInferenceEndpointRequest> =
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

export const unmarshalGetInferenceEndpointSchemaRequestSchema: z.ZodType<GetInferenceEndpointSchemaRequest> =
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

export const unmarshalGetServedModelBuildLogsRequestSchema: z.ZodType<GetServedModelBuildLogsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      served_model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      servedModelName: d.served_model_name,
    }));

export const unmarshalGetServedModelBuildLogsResponseSchema: z.ZodType<GetServedModelBuildLogsResponse> =
  z
    .object({
      logs: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      logs: d.logs,
    }));

export const unmarshalGetServedModelLogsRequestSchema: z.ZodType<GetServedModelLogsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      served_model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      servedModelName: d.served_model_name,
    }));

export const unmarshalGetServedModelLogsResponseSchema: z.ZodType<GetServedModelLogsResponse> =
  z
    .object({
      logs: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      logs: d.logs,
    }));

export const unmarshalGoogleCloudVertexAiConfigSchema: z.ZodType<GoogleCloudVertexAiConfig> =
  z
    .object({
      private_key: z
        .string()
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
      private_key_plaintext: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      privateKey: d.private_key,
      projectId: d.project_id,
      region: d.region,
      privateKeyPlaintext: d.private_key_plaintext,
    }));

export const unmarshalInferenceEndpointSchema: z.ZodType<InferenceEndpoint> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalInferenceEndpointStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    config: z
      .lazy(() => unmarshalEndpointCoreConfigSummarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalEndpointTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    task: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    ai_gateway: z
      .lazy(() => unmarshalAiGatewayConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    budget_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    usage_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    telemetry_config: z
      .lazy(() => unmarshalTelemetryConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    creationTimestamp: d.creation_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    state: d.state,
    config: d.config,
    tags: d.tags,
    id: d.id,
    task: d.task,
    aiGateway: d.ai_gateway,
    budgetPolicyId: d.budget_policy_id,
    description: d.description,
    usagePolicyId: d.usage_policy_id,
    telemetryConfig: d.telemetry_config,
  }));

export const unmarshalInferenceEndpointDetailedSchema: z.ZodType<InferenceEndpointDetailed> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creation_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      last_updated_timestamp: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .lazy(() => unmarshalInferenceEndpointStateSchema)
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalEndpointCoreConfigOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      pending_config: z
        .lazy(() => unmarshalPendingConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalEndpointTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      task: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      route_optimized: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      endpoint_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      data_plane_info: z
        .lazy(() => unmarshalModelDataPlaneInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      ai_gateway: z
        .lazy(() => unmarshalAiGatewayConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      budget_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_notifications: z
        .lazy(() => unmarshalEmailNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      telemetry_config: z
        .lazy(() => unmarshalTelemetryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      creator: d.creator,
      creationTimestamp: d.creation_timestamp,
      lastUpdatedTimestamp: d.last_updated_timestamp,
      state: d.state,
      config: d.config,
      pendingConfig: d.pending_config,
      id: d.id,
      permissionLevel: d.permission_level,
      tags: d.tags,
      task: d.task,
      routeOptimized: d.route_optimized,
      endpointUrl: d.endpoint_url,
      dataPlaneInfo: d.data_plane_info,
      aiGateway: d.ai_gateway,
      budgetPolicyId: d.budget_policy_id,
      emailNotifications: d.email_notifications,
      description: d.description,
      telemetryConfig: d.telemetry_config,
    }));

export const unmarshalInferenceEndpointStateSchema: z.ZodType<InferenceEndpointState> =
  z
    .object({
      ready: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config_update: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ready: d.ready,
      configUpdate: d.config_update,
    }));

export const unmarshalInferenceTableConfigSchema: z.ZodType<InferenceTableConfig> =
  z
    .object({
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      table_name_prefix: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      catalogName: d.catalog_name,
      schemaName: d.schema_name,
      tableNamePrefix: d.table_name_prefix,
      enabled: d.enabled,
    }));

export const unmarshalListInferenceEndpointsRequestSchema: z.ZodType<ListInferenceEndpointsRequest> =
  z.object({});

export const unmarshalListInferenceEndpointsResponseSchema: z.ZodType<ListInferenceEndpointsResponse> =
  z
    .object({
      endpoints: z
        .array(z.lazy(() => unmarshalInferenceEndpointSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      endpoints: d.endpoints,
    }));

export const unmarshalModelDataPlaneInfoSchema: z.ZodType<ModelDataPlaneInfo> =
  z
    .object({
      query_info: z
        .lazy(() => unmarshalDataPlaneInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      queryInfo: d.query_info,
    }));

export const unmarshalOpenAiConfigSchema: z.ZodType<OpenAiConfig> = z
  .object({
    openai_api_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_api_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_api_base: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_api_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_deployment_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_organization: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    microsoft_entra_tenant_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    microsoft_entra_client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    microsoft_entra_client_secret: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    openai_api_key_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    microsoft_entra_client_secret_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    openaiApiKey: d.openai_api_key,
    openaiApiType: d.openai_api_type,
    openaiApiBase: d.openai_api_base,
    openaiApiVersion: d.openai_api_version,
    openaiDeploymentName: d.openai_deployment_name,
    openaiOrganization: d.openai_organization,
    microsoftEntraTenantId: d.microsoft_entra_tenant_id,
    microsoftEntraClientId: d.microsoft_entra_client_id,
    microsoftEntraClientSecret: d.microsoft_entra_client_secret,
    openaiApiKeyPlaintext: d.openai_api_key_plaintext,
    microsoftEntraClientSecretPlaintext:
      d.microsoft_entra_client_secret_plaintext,
  }));

export const unmarshalPaLmConfigSchema: z.ZodType<PaLmConfig> = z
  .object({
    palm_api_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    palm_api_key_plaintext: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    palmApiKey: d.palm_api_key,
    palmApiKeyPlaintext: d.palm_api_key_plaintext,
  }));

export const unmarshalPatchInferenceEndpointTagsRequestSchema: z.ZodType<PatchInferenceEndpointTagsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      add_tags: z
        .array(z.lazy(() => unmarshalEndpointTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      delete_tags: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      addTags: d.add_tags,
      deleteTags: d.delete_tags,
    }));

export const unmarshalPatchInferenceEndpointTagsResponseSchema: z.ZodType<PatchInferenceEndpointTagsResponse> =
  z
    .object({
      tags: z
        .array(z.lazy(() => unmarshalEndpointTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tags: d.tags,
    }));

export const unmarshalPatchInferenceEndpointTelemetryConfigRequestSchema: z.ZodType<PatchInferenceEndpointTelemetryConfigRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      telemetry_config: z
        .lazy(() => unmarshalTelemetryConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      telemetryConfig: d.telemetry_config,
    }));

export const unmarshalPayloadTableSchema: z.ZodType<PayloadTable> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    status: d.status,
    statusMessage: d.status_message,
  }));

export const unmarshalPendingConfigSchema: z.ZodType<PendingConfig> = z
  .object({
    served_entities: z
      .array(z.lazy(() => unmarshalServedModelSchema))
      .nullish()
      .transform(v => v ?? undefined),
    served_models: z
      .array(z.lazy(() => unmarshalServedModelSchema))
      .nullish()
      .transform(v => v ?? undefined),
    traffic_config: z
      .lazy(() => unmarshalTrafficConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    config_version: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    auto_capture_config: z
      .lazy(() => unmarshalAutoCaptureConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    servedEntities: d.served_entities,
    servedModels: d.served_models,
    trafficConfig: d.traffic_config,
    configVersion: d.config_version,
    startTime: d.start_time,
    autoCaptureConfig: d.auto_capture_config,
  }));

export const unmarshalPiiSettingsSchema: z.ZodType<PiiSettings> = z
  .object({
    behavior: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    behavior: d.behavior,
  }));

export const unmarshalPtEndpointCoreConfigSchema: z.ZodType<PtEndpointCoreConfig> =
  z
    .object({
      served_entities: z
        .array(z.lazy(() => unmarshalPtServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      traffic_config: z
        .lazy(() => unmarshalTrafficConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      servedEntities: d.served_entities,
      trafficConfig: d.traffic_config,
    }));

export const unmarshalPtServedModelSchema: z.ZodType<PtServedModel> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provisioned_model_units: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    burst_scaling_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    pt_term: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    entityName: d.entity_name,
    entityVersion: d.entity_version,
    provisionedModelUnits: d.provisioned_model_units,
    burstScalingEnabled: d.burst_scaling_enabled,
    ptTerm: d.pt_term,
  }));

export const unmarshalPutInferenceEndpointAiGatewayRequestSchema: z.ZodType<PutInferenceEndpointAiGatewayRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      usage_tracking_config: z
        .lazy(() => unmarshalUsageTrackingConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      inference_table_config: z
        .lazy(() => unmarshalInferenceTableConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalAiGatewayRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
      guardrails: z
        .lazy(() => unmarshalAiGuardrailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      fallback_config: z
        .lazy(() => unmarshalFallbackConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      usageTrackingConfig: d.usage_tracking_config,
      inferenceTableConfig: d.inference_table_config,
      rateLimits: d.rate_limits,
      guardrails: d.guardrails,
      fallbackConfig: d.fallback_config,
    }));

export const unmarshalPutInferenceEndpointAiGatewayResponseSchema: z.ZodType<PutInferenceEndpointAiGatewayResponse> =
  z
    .object({
      usage_tracking_config: z
        .lazy(() => unmarshalUsageTrackingConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      inference_table_config: z
        .lazy(() => unmarshalInferenceTableConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalAiGatewayRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
      guardrails: z
        .lazy(() => unmarshalAiGuardrailsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      fallback_config: z
        .lazy(() => unmarshalFallbackConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      usageTrackingConfig: d.usage_tracking_config,
      inferenceTableConfig: d.inference_table_config,
      rateLimits: d.rate_limits,
      guardrails: d.guardrails,
      fallbackConfig: d.fallback_config,
    }));

export const unmarshalPutInferenceEndpointConfigRequestSchema: z.ZodType<PutInferenceEndpointConfigRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      served_entities: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      served_models: z
        .array(z.lazy(() => unmarshalServedModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      traffic_config: z
        .lazy(() => unmarshalTrafficConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      auto_capture_config: z
        .lazy(() => unmarshalAutoCaptureConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      servedEntities: d.served_entities,
      servedModels: d.served_models,
      trafficConfig: d.traffic_config,
      autoCaptureConfig: d.auto_capture_config,
    }));

export const unmarshalPutInferenceEndpointRateLimitsRequestSchema: z.ZodType<PutInferenceEndpointRateLimitsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rate_limits: z
        .array(z.lazy(() => unmarshalRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      rateLimits: d.rate_limits,
    }));

export const unmarshalPutInferenceEndpointRateLimitsResponseSchema: z.ZodType<PutInferenceEndpointRateLimitsResponse> =
  z
    .object({
      rate_limits: z
        .array(z.lazy(() => unmarshalRateLimitSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      rateLimits: d.rate_limits,
    }));

export const unmarshalPutPtEndpointConfigRequestSchema: z.ZodType<PutPtEndpointConfigRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .lazy(() => unmarshalPtEndpointCoreConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      config: d.config,
    }));

export const unmarshalRateLimitSchema: z.ZodType<RateLimit> = z
  .object({
    calls: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    renewal_period: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    calls: d.calls,
    key: d.key,
    renewalPeriod: d.renewal_period,
  }));

export const unmarshalRouteSchema: z.ZodType<Route> = z
  .object({
    served_model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    traffic_percentage: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    served_entity_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    servedModelName: d.served_model_name,
    trafficPercentage: d.traffic_percentage,
    servedEntityName: d.served_entity_name,
  }));

export const unmarshalServedModelSchema: z.ZodType<ServedModel> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    external_model: z
      .lazy(() => unmarshalExternalModelSchema)
      .nullish()
      .transform(v => v ?? undefined),
    entity_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    min_provisioned_throughput: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    max_provisioned_throughput: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_provisioned_concurrency: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    max_provisioned_concurrency: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    min_replicas: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    max_replicas: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    workload_size: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    provisioned_model_units: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    burst_scaling_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    scale_to_zero_enabled: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    environment_vars: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    instance_profile_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    foundation_model: z
      .lazy(() => unmarshalFoundationModelSchema)
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .lazy(() => unmarshalServedModelStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    externalModel: d.external_model,
    entityName: d.entity_name,
    entityVersion: d.entity_version,
    minProvisionedThroughput: d.min_provisioned_throughput,
    maxProvisionedThroughput: d.max_provisioned_throughput,
    minProvisionedConcurrency: d.min_provisioned_concurrency,
    maxProvisionedConcurrency: d.max_provisioned_concurrency,
    minReplicas: d.min_replicas,
    maxReplicas: d.max_replicas,
    workloadSize: d.workload_size,
    provisionedModelUnits: d.provisioned_model_units,
    burstScalingEnabled: d.burst_scaling_enabled,
    scaleToZeroEnabled: d.scale_to_zero_enabled,
    modelName: d.model_name,
    modelVersion: d.model_version,
    environmentVars: d.environment_vars,
    instanceProfileArn: d.instance_profile_arn,
    foundationModel: d.foundation_model,
    state: d.state,
    creator: d.creator,
    creationTimestamp: d.creation_timestamp,
  }));

export const unmarshalServedModelLiteSchema: z.ZodType<ServedModelLite> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    model_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    entity_version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    external_model: z
      .lazy(() => unmarshalExternalModelSchema)
      .nullish()
      .transform(v => v ?? undefined),
    foundation_model: z
      .lazy(() => unmarshalFoundationModelSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    modelName: d.model_name,
    entityName: d.entity_name,
    modelVersion: d.model_version,
    entityVersion: d.entity_version,
    externalModel: d.external_model,
    foundationModel: d.foundation_model,
  }));

export const unmarshalServedModelStateSchema: z.ZodType<ServedModelState> = z
  .object({
    deployment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    deployment_state_message: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    deployment: d.deployment,
    deploymentStateMessage: d.deployment_state_message,
  }));

export const unmarshalTelemetryConfigSchema: z.ZodType<TelemetryConfig> = z
  .object({
    telemetry_profile_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_names: z
      .lazy(() => unmarshalUnityCatalogTableNamesSchema)
      .nullish()
      .transform(v => v ?? undefined),
    inference_table_config: z
      .lazy(() => unmarshalTelemetryInferenceTableConfigSchema)
      .nullish()
      .transform(v => v ?? undefined),
    enabled_telemetry_features: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.telemetry_profile_id, d.table_names].filter(v => v !== undefined)
        .length <= 1,
    {message: 'TelemetryConfig.TelemetryProfile: multiple oneof members set'}
  )
  .transform(d => ({
    telemetryProfile:
      d.telemetry_profile_id !== undefined
        ? {
            $case: 'telemetryProfileId' as const,
            telemetryProfileId: d.telemetry_profile_id,
          }
        : d.table_names !== undefined
          ? {$case: 'tableNames' as const, tableNames: d.table_names}
          : undefined,
    inferenceTableConfig: d.inference_table_config,
    enabledTelemetryFeatures: d.enabled_telemetry_features,
  }));

export const unmarshalTelemetryInferenceTableConfigSchema: z.ZodType<TelemetryInferenceTableConfig> =
  z
    .object({
      sampling_fraction: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      samplingFraction: d.sampling_fraction,
      name: d.name,
    }));

export const unmarshalTrafficConfigSchema: z.ZodType<TrafficConfig> = z
  .object({
    routes: z
      .array(z.lazy(() => unmarshalRouteSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    routes: d.routes,
  }));

export const unmarshalUnityCatalogTableNamesSchema: z.ZodType<UnityCatalogTableNames> =
  z
    .object({
      logs_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      metrics_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      traces_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      annotations_table: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      logsTable: d.logs_table,
      metricsTable: d.metrics_table,
      tracesTable: d.traces_table,
      annotationsTable: d.annotations_table,
    }));

export const unmarshalUpdateInferenceEndpointNotificationsRequestSchema: z.ZodType<UpdateInferenceEndpointNotificationsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_notifications: z
        .lazy(() => unmarshalEmailNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      emailNotifications: d.email_notifications,
    }));

export const unmarshalUpdateInferenceEndpointNotificationsResponseSchema: z.ZodType<UpdateInferenceEndpointNotificationsResponse> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_notifications: z
        .lazy(() => unmarshalEmailNotificationsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      emailNotifications: d.email_notifications,
    }));

export const unmarshalUsageTrackingConfigSchema: z.ZodType<UsageTrackingConfig> =
  z
    .object({
      enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      enabled: d.enabled,
    }));

export const marshalAi21LabsConfigSchema: z.ZodType = z
  .object({
    ai21labsApiKey: z.string().optional(),
    ai21labsApiKeyPlaintext: z.string().optional(),
  })
  .transform(d => ({
    ai21labs_api_key: d.ai21labsApiKey,
    ai21labs_api_key_plaintext: d.ai21labsApiKeyPlaintext,
  }));

export const marshalAiGatewayConfigSchema: z.ZodType = z
  .object({
    usageTrackingConfig: z
      .lazy(() => marshalUsageTrackingConfigSchema)
      .optional(),
    inferenceTableConfig: z
      .lazy(() => marshalInferenceTableConfigSchema)
      .optional(),
    rateLimits: z
      .array(z.lazy(() => marshalAiGatewayRateLimitSchema))
      .optional(),
    guardrails: z.lazy(() => marshalAiGuardrailsSchema).optional(),
    fallbackConfig: z.lazy(() => marshalFallbackConfigSchema).optional(),
  })
  .transform(d => ({
    usage_tracking_config: d.usageTrackingConfig,
    inference_table_config: d.inferenceTableConfig,
    rate_limits: d.rateLimits,
    guardrails: d.guardrails,
    fallback_config: d.fallbackConfig,
  }));

export const marshalAiGatewayRateLimitSchema: z.ZodType = z
  .object({
    calls: z.bigint().optional(),
    key: z.string().optional(),
    renewalPeriod: z.string().optional(),
    principal: z.string().optional(),
    tokens: z.bigint().optional(),
  })
  .transform(d => ({
    calls: d.calls,
    key: d.key,
    renewal_period: d.renewalPeriod,
    principal: d.principal,
    tokens: d.tokens,
  }));

export const marshalAiGuardrailParametersSchema: z.ZodType = z
  .object({
    safety: z.boolean().optional(),
    pii: z.lazy(() => marshalPiiSettingsSchema).optional(),
    validTopics: z.array(z.string()).optional(),
    invalidKeywords: z.array(z.string()).optional(),
  })
  .transform(d => ({
    safety: d.safety,
    pii: d.pii,
    valid_topics: d.validTopics,
    invalid_keywords: d.invalidKeywords,
  }));

export const marshalAiGuardrailsSchema: z.ZodType = z
  .object({
    input: z.lazy(() => marshalAiGuardrailParametersSchema).optional(),
    output: z.lazy(() => marshalAiGuardrailParametersSchema).optional(),
  })
  .transform(d => ({
    input: d.input,
    output: d.output,
  }));

export const marshalAmazonBedrockConfigSchema: z.ZodType = z
  .object({
    awsRegion: z.string().optional(),
    awsAccessKeyId: z.string().optional(),
    awsSecretAccessKey: z.string().optional(),
    bedrockProvider: z.string().optional(),
    awsAccessKeyIdPlaintext: z.string().optional(),
    awsSecretAccessKeyPlaintext: z.string().optional(),
    instanceProfileArn: z.string().optional(),
    ucServiceCredentialName: z.string().optional(),
  })
  .transform(d => ({
    aws_region: d.awsRegion,
    aws_access_key_id: d.awsAccessKeyId,
    aws_secret_access_key: d.awsSecretAccessKey,
    bedrock_provider: d.bedrockProvider,
    aws_access_key_id_plaintext: d.awsAccessKeyIdPlaintext,
    aws_secret_access_key_plaintext: d.awsSecretAccessKeyPlaintext,
    instance_profile_arn: d.instanceProfileArn,
    uc_service_credential_name: d.ucServiceCredentialName,
  }));

export const marshalAnthropicConfigSchema: z.ZodType = z
  .object({
    anthropicApiKey: z.string().optional(),
    anthropicApiKeyPlaintext: z.string().optional(),
  })
  .transform(d => ({
    anthropic_api_key: d.anthropicApiKey,
    anthropic_api_key_plaintext: d.anthropicApiKeyPlaintext,
  }));

export const marshalApiKeyAuthSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
    valuePlaintext: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
    value_plaintext: d.valuePlaintext,
  }));

export const marshalAutoCaptureConfigSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    tableNamePrefix: z.string().optional(),
    state: z.lazy(() => marshalAutoCaptureStateSchema).optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    table_name_prefix: d.tableNamePrefix,
    state: d.state,
    enabled: d.enabled,
  }));

export const marshalAutoCaptureStateSchema: z.ZodType = z
  .object({
    payloadTable: z.lazy(() => marshalPayloadTableSchema).optional(),
  })
  .transform(d => ({
    payload_table: d.payloadTable,
  }));

export const marshalBearerTokenAuthSchema: z.ZodType = z
  .object({
    token: z.string().optional(),
    tokenPlaintext: z.string().optional(),
  })
  .transform(d => ({
    token: d.token,
    token_plaintext: d.tokenPlaintext,
  }));

export const marshalCohereConfigSchema: z.ZodType = z
  .object({
    cohereApiKey: z.string().optional(),
    cohereApiKeyPlaintext: z.string().optional(),
    cohereApiBase: z.string().optional(),
  })
  .transform(d => ({
    cohere_api_key: d.cohereApiKey,
    cohere_api_key_plaintext: d.cohereApiKeyPlaintext,
    cohere_api_base: d.cohereApiBase,
  }));

export const marshalCreateInferenceEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    config: z.lazy(() => marshalEndpointCoreConfigSchema).optional(),
    tags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
    routeOptimized: z.boolean().optional(),
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
    aiGateway: z.lazy(() => marshalAiGatewayConfigSchema).optional(),
    budgetPolicyId: z.string().optional(),
    emailNotifications: z
      .lazy(() => marshalEmailNotificationsSchema)
      .optional(),
    description: z.string().optional(),
    telemetryConfig: z.lazy(() => marshalTelemetryConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    config: d.config,
    tags: d.tags,
    route_optimized: d.routeOptimized,
    rate_limits: d.rateLimits,
    ai_gateway: d.aiGateway,
    budget_policy_id: d.budgetPolicyId,
    email_notifications: d.emailNotifications,
    description: d.description,
    telemetry_config: d.telemetryConfig,
  }));

export const marshalCreatePtEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    config: z.lazy(() => marshalPtEndpointCoreConfigSchema).optional(),
    tags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
    aiGateway: z.lazy(() => marshalAiGatewayConfigSchema).optional(),
    budgetPolicyId: z.string().optional(),
    emailNotifications: z
      .lazy(() => marshalEmailNotificationsSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    config: d.config,
    tags: d.tags,
    ai_gateway: d.aiGateway,
    budget_policy_id: d.budgetPolicyId,
    email_notifications: d.emailNotifications,
  }));

export const marshalCustomProviderConfigSchema: z.ZodType = z
  .object({
    customProviderUrl: z.string().optional(),
    bearerTokenAuth: z.lazy(() => marshalBearerTokenAuthSchema).optional(),
    apiKeyAuth: z.lazy(() => marshalApiKeyAuthSchema).optional(),
  })
  .transform(d => ({
    custom_provider_url: d.customProviderUrl,
    bearer_token_auth: d.bearerTokenAuth,
    api_key_auth: d.apiKeyAuth,
  }));

export const marshalDataPlaneInfoSchema: z.ZodType = z
  .object({
    endpointUrl: z.string().optional(),
    authorizationDetails: z.string().optional(),
  })
  .transform(d => ({
    endpoint_url: d.endpointUrl,
    authorization_details: d.authorizationDetails,
  }));

export const marshalDatabricksModelServingConfigSchema: z.ZodType = z
  .object({
    databricksApiToken: z.string().optional(),
    databricksWorkspaceUrl: z.string().optional(),
    databricksApiTokenPlaintext: z.string().optional(),
  })
  .transform(d => ({
    databricks_api_token: d.databricksApiToken,
    databricks_workspace_url: d.databricksWorkspaceUrl,
    databricks_api_token_plaintext: d.databricksApiTokenPlaintext,
  }));

export const marshalDeleteInferenceEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteInferenceEndpointResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalEmailNotificationsSchema: z.ZodType = z
  .object({
    onUpdateSuccess: z.array(z.string()).optional(),
    onUpdateFailure: z.array(z.string()).optional(),
  })
  .transform(d => ({
    on_update_success: d.onUpdateSuccess,
    on_update_failure: d.onUpdateFailure,
  }));

export const marshalEndpointCoreConfigSchema: z.ZodType = z
  .object({
    servedEntities: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    servedModels: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    trafficConfig: z.lazy(() => marshalTrafficConfigSchema).optional(),
    autoCaptureConfig: z.lazy(() => marshalAutoCaptureConfigSchema).optional(),
  })
  .transform(d => ({
    served_entities: d.servedEntities,
    served_models: d.servedModels,
    traffic_config: d.trafficConfig,
    auto_capture_config: d.autoCaptureConfig,
  }));

export const marshalEndpointCoreConfigOutputSchema: z.ZodType = z
  .object({
    configVersion: z.bigint().optional(),
    servedEntities: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    servedModels: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    trafficConfig: z.lazy(() => marshalTrafficConfigSchema).optional(),
    autoCaptureConfig: z.lazy(() => marshalAutoCaptureConfigSchema).optional(),
  })
  .transform(d => ({
    config_version: d.configVersion,
    served_entities: d.servedEntities,
    served_models: d.servedModels,
    traffic_config: d.trafficConfig,
    auto_capture_config: d.autoCaptureConfig,
  }));

export const marshalEndpointCoreConfigSummarySchema: z.ZodType = z
  .object({
    servedEntities: z
      .array(z.lazy(() => marshalServedModelLiteSchema))
      .optional(),
    servedModels: z
      .array(z.lazy(() => marshalServedModelLiteSchema))
      .optional(),
  })
  .transform(d => ({
    served_entities: d.servedEntities,
    served_models: d.servedModels,
  }));

export const marshalEndpointTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalExternalFunctionRequestSchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
    method: z.string().optional(),
    path: z.string().optional(),
    json: z.string().optional(),
    headers: z.string().optional(),
    params: z.string().optional(),
    subDomain: z.string().optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
    method: d.method,
    path: d.path,
    json: d.json,
    headers: d.headers,
    params: d.params,
    sub_domain: d.subDomain,
  }));

export const marshalExternalModelSchema: z.ZodType = z
  .object({
    provider: z.string().optional(),
    name: z.string().optional(),
    task: z.string().optional(),
    config: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('ai21labsConfig'),
          ai21labsConfig: z.lazy(() => marshalAi21LabsConfigSchema),
        }),
        z.object({
          $case: z.literal('anthropicConfig'),
          anthropicConfig: z.lazy(() => marshalAnthropicConfigSchema),
        }),
        z.object({
          $case: z.literal('amazonBedrockConfig'),
          amazonBedrockConfig: z.lazy(() => marshalAmazonBedrockConfigSchema),
        }),
        z.object({
          $case: z.literal('cohereConfig'),
          cohereConfig: z.lazy(() => marshalCohereConfigSchema),
        }),
        z.object({
          $case: z.literal('googleCloudVertexAiConfig'),
          googleCloudVertexAiConfig: z.lazy(
            () => marshalGoogleCloudVertexAiConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('databricksModelServingConfig'),
          databricksModelServingConfig: z.lazy(
            () => marshalDatabricksModelServingConfigSchema
          ),
        }),
        z.object({
          $case: z.literal('openaiConfig'),
          openaiConfig: z.lazy(() => marshalOpenAiConfigSchema),
        }),
        z.object({
          $case: z.literal('palmConfig'),
          palmConfig: z.lazy(() => marshalPaLmConfigSchema),
        }),
        z.object({
          $case: z.literal('customProviderConfig'),
          customProviderConfig: z.lazy(() => marshalCustomProviderConfigSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    provider: d.provider,
    name: d.name,
    task: d.task,
    ...(d.config?.$case === 'ai21labsConfig' && {
      ai21labs_config: d.config.ai21labsConfig,
    }),
    ...(d.config?.$case === 'anthropicConfig' && {
      anthropic_config: d.config.anthropicConfig,
    }),
    ...(d.config?.$case === 'amazonBedrockConfig' && {
      amazon_bedrock_config: d.config.amazonBedrockConfig,
    }),
    ...(d.config?.$case === 'cohereConfig' && {
      cohere_config: d.config.cohereConfig,
    }),
    ...(d.config?.$case === 'googleCloudVertexAiConfig' && {
      google_cloud_vertex_ai_config: d.config.googleCloudVertexAiConfig,
    }),
    ...(d.config?.$case === 'databricksModelServingConfig' && {
      databricks_model_serving_config: d.config.databricksModelServingConfig,
    }),
    ...(d.config?.$case === 'openaiConfig' && {
      openai_config: d.config.openaiConfig,
    }),
    ...(d.config?.$case === 'palmConfig' && {palm_config: d.config.palmConfig}),
    ...(d.config?.$case === 'customProviderConfig' && {
      custom_provider_config: d.config.customProviderConfig,
    }),
  }));

export const marshalFallbackConfigSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

export const marshalFoundationModelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    docs: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    docs: d.docs,
    description: d.description,
  }));

export const marshalGetExportEndpointMetricsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetInferenceEndpointRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetInferenceEndpointSchemaRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetServedModelBuildLogsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    servedModelName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    served_model_name: d.servedModelName,
  }));

export const marshalGetServedModelBuildLogsResponseSchema: z.ZodType = z
  .object({
    logs: z.string().optional(),
  })
  .transform(d => ({
    logs: d.logs,
  }));

export const marshalGetServedModelLogsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    servedModelName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    served_model_name: d.servedModelName,
  }));

export const marshalGetServedModelLogsResponseSchema: z.ZodType = z
  .object({
    logs: z.string().optional(),
  })
  .transform(d => ({
    logs: d.logs,
  }));

export const marshalGoogleCloudVertexAiConfigSchema: z.ZodType = z
  .object({
    privateKey: z.string().optional(),
    projectId: z.string().optional(),
    region: z.string().optional(),
    privateKeyPlaintext: z.string().optional(),
  })
  .transform(d => ({
    private_key: d.privateKey,
    project_id: d.projectId,
    region: d.region,
    private_key_plaintext: d.privateKeyPlaintext,
  }));

export const marshalInferenceEndpointSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creator: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    state: z.lazy(() => marshalInferenceEndpointStateSchema).optional(),
    config: z.lazy(() => marshalEndpointCoreConfigSummarySchema).optional(),
    tags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
    id: z.string().optional(),
    task: z.string().optional(),
    aiGateway: z.lazy(() => marshalAiGatewayConfigSchema).optional(),
    budgetPolicyId: z.string().optional(),
    description: z.string().optional(),
    usagePolicyId: z.string().optional(),
    telemetryConfig: z.lazy(() => marshalTelemetryConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    state: d.state,
    config: d.config,
    tags: d.tags,
    id: d.id,
    task: d.task,
    ai_gateway: d.aiGateway,
    budget_policy_id: d.budgetPolicyId,
    description: d.description,
    usage_policy_id: d.usagePolicyId,
    telemetry_config: d.telemetryConfig,
  }));

export const marshalInferenceEndpointDetailedSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creator: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    state: z.lazy(() => marshalInferenceEndpointStateSchema).optional(),
    config: z.lazy(() => marshalEndpointCoreConfigOutputSchema).optional(),
    pendingConfig: z.lazy(() => marshalPendingConfigSchema).optional(),
    id: z.string().optional(),
    permissionLevel: z.string().optional(),
    tags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
    task: z.string().optional(),
    routeOptimized: z.boolean().optional(),
    endpointUrl: z.string().optional(),
    dataPlaneInfo: z.lazy(() => marshalModelDataPlaneInfoSchema).optional(),
    aiGateway: z.lazy(() => marshalAiGatewayConfigSchema).optional(),
    budgetPolicyId: z.string().optional(),
    emailNotifications: z
      .lazy(() => marshalEmailNotificationsSchema)
      .optional(),
    description: z.string().optional(),
    telemetryConfig: z.lazy(() => marshalTelemetryConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    creator: d.creator,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    state: d.state,
    config: d.config,
    pending_config: d.pendingConfig,
    id: d.id,
    permission_level: d.permissionLevel,
    tags: d.tags,
    task: d.task,
    route_optimized: d.routeOptimized,
    endpoint_url: d.endpointUrl,
    data_plane_info: d.dataPlaneInfo,
    ai_gateway: d.aiGateway,
    budget_policy_id: d.budgetPolicyId,
    email_notifications: d.emailNotifications,
    description: d.description,
    telemetry_config: d.telemetryConfig,
  }));

export const marshalInferenceEndpointStateSchema: z.ZodType = z
  .object({
    ready: z.string().optional(),
    configUpdate: z.string().optional(),
  })
  .transform(d => ({
    ready: d.ready,
    config_update: d.configUpdate,
  }));

export const marshalInferenceTableConfigSchema: z.ZodType = z
  .object({
    catalogName: z.string().optional(),
    schemaName: z.string().optional(),
    tableNamePrefix: z.string().optional(),
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    catalog_name: d.catalogName,
    schema_name: d.schemaName,
    table_name_prefix: d.tableNamePrefix,
    enabled: d.enabled,
  }));

export const marshalListInferenceEndpointsRequestSchema: z.ZodType = z.object(
  {}
);

export const marshalListInferenceEndpointsResponseSchema: z.ZodType = z
  .object({
    endpoints: z.array(z.lazy(() => marshalInferenceEndpointSchema)).optional(),
  })
  .transform(d => ({
    endpoints: d.endpoints,
  }));

export const marshalModelDataPlaneInfoSchema: z.ZodType = z
  .object({
    queryInfo: z.lazy(() => marshalDataPlaneInfoSchema).optional(),
  })
  .transform(d => ({
    query_info: d.queryInfo,
  }));

export const marshalOpenAiConfigSchema: z.ZodType = z
  .object({
    openaiApiKey: z.string().optional(),
    openaiApiType: z.string().optional(),
    openaiApiBase: z.string().optional(),
    openaiApiVersion: z.string().optional(),
    openaiDeploymentName: z.string().optional(),
    openaiOrganization: z.string().optional(),
    microsoftEntraTenantId: z.string().optional(),
    microsoftEntraClientId: z.string().optional(),
    microsoftEntraClientSecret: z.string().optional(),
    openaiApiKeyPlaintext: z.string().optional(),
    microsoftEntraClientSecretPlaintext: z.string().optional(),
  })
  .transform(d => ({
    openai_api_key: d.openaiApiKey,
    openai_api_type: d.openaiApiType,
    openai_api_base: d.openaiApiBase,
    openai_api_version: d.openaiApiVersion,
    openai_deployment_name: d.openaiDeploymentName,
    openai_organization: d.openaiOrganization,
    microsoft_entra_tenant_id: d.microsoftEntraTenantId,
    microsoft_entra_client_id: d.microsoftEntraClientId,
    microsoft_entra_client_secret: d.microsoftEntraClientSecret,
    openai_api_key_plaintext: d.openaiApiKeyPlaintext,
    microsoft_entra_client_secret_plaintext:
      d.microsoftEntraClientSecretPlaintext,
  }));

export const marshalPaLmConfigSchema: z.ZodType = z
  .object({
    palmApiKey: z.string().optional(),
    palmApiKeyPlaintext: z.string().optional(),
  })
  .transform(d => ({
    palm_api_key: d.palmApiKey,
    palm_api_key_plaintext: d.palmApiKeyPlaintext,
  }));

export const marshalPatchInferenceEndpointTagsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    addTags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
    deleteTags: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    add_tags: d.addTags,
    delete_tags: d.deleteTags,
  }));

export const marshalPatchInferenceEndpointTagsResponseSchema: z.ZodType = z
  .object({
    tags: z.array(z.lazy(() => marshalEndpointTagSchema)).optional(),
  })
  .transform(d => ({
    tags: d.tags,
  }));

export const marshalPatchInferenceEndpointTelemetryConfigRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      telemetryConfig: z.lazy(() => marshalTelemetryConfigSchema).optional(),
    })
    .transform(d => ({
      name: d.name,
      telemetry_config: d.telemetryConfig,
    }));

export const marshalPayloadTableSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    status: z.string().optional(),
    statusMessage: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    status: d.status,
    status_message: d.statusMessage,
  }));

export const marshalPendingConfigSchema: z.ZodType = z
  .object({
    servedEntities: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    servedModels: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    trafficConfig: z.lazy(() => marshalTrafficConfigSchema).optional(),
    configVersion: z.number().int().optional(),
    startTime: z.bigint().optional(),
    autoCaptureConfig: z.lazy(() => marshalAutoCaptureConfigSchema).optional(),
  })
  .transform(d => ({
    served_entities: d.servedEntities,
    served_models: d.servedModels,
    traffic_config: d.trafficConfig,
    config_version: d.configVersion,
    start_time: d.startTime,
    auto_capture_config: d.autoCaptureConfig,
  }));

export const marshalPiiSettingsSchema: z.ZodType = z
  .object({
    behavior: z.string().optional(),
  })
  .transform(d => ({
    behavior: d.behavior,
  }));

export const marshalPtEndpointCoreConfigSchema: z.ZodType = z
  .object({
    servedEntities: z
      .array(z.lazy(() => marshalPtServedModelSchema))
      .optional(),
    trafficConfig: z.lazy(() => marshalTrafficConfigSchema).optional(),
  })
  .transform(d => ({
    served_entities: d.servedEntities,
    traffic_config: d.trafficConfig,
  }));

export const marshalPtServedModelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    entityName: z.string().optional(),
    entityVersion: z.string().optional(),
    provisionedModelUnits: z.bigint().optional(),
    burstScalingEnabled: z.boolean().optional(),
    ptTerm: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    entity_name: d.entityName,
    entity_version: d.entityVersion,
    provisioned_model_units: d.provisionedModelUnits,
    burst_scaling_enabled: d.burstScalingEnabled,
    pt_term: d.ptTerm,
  }));

export const marshalPutInferenceEndpointAiGatewayRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    usageTrackingConfig: z
      .lazy(() => marshalUsageTrackingConfigSchema)
      .optional(),
    inferenceTableConfig: z
      .lazy(() => marshalInferenceTableConfigSchema)
      .optional(),
    rateLimits: z
      .array(z.lazy(() => marshalAiGatewayRateLimitSchema))
      .optional(),
    guardrails: z.lazy(() => marshalAiGuardrailsSchema).optional(),
    fallbackConfig: z.lazy(() => marshalFallbackConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    usage_tracking_config: d.usageTrackingConfig,
    inference_table_config: d.inferenceTableConfig,
    rate_limits: d.rateLimits,
    guardrails: d.guardrails,
    fallback_config: d.fallbackConfig,
  }));

export const marshalPutInferenceEndpointAiGatewayResponseSchema: z.ZodType = z
  .object({
    usageTrackingConfig: z
      .lazy(() => marshalUsageTrackingConfigSchema)
      .optional(),
    inferenceTableConfig: z
      .lazy(() => marshalInferenceTableConfigSchema)
      .optional(),
    rateLimits: z
      .array(z.lazy(() => marshalAiGatewayRateLimitSchema))
      .optional(),
    guardrails: z.lazy(() => marshalAiGuardrailsSchema).optional(),
    fallbackConfig: z.lazy(() => marshalFallbackConfigSchema).optional(),
  })
  .transform(d => ({
    usage_tracking_config: d.usageTrackingConfig,
    inference_table_config: d.inferenceTableConfig,
    rate_limits: d.rateLimits,
    guardrails: d.guardrails,
    fallback_config: d.fallbackConfig,
  }));

export const marshalPutInferenceEndpointConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    servedEntities: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    servedModels: z.array(z.lazy(() => marshalServedModelSchema)).optional(),
    trafficConfig: z.lazy(() => marshalTrafficConfigSchema).optional(),
    autoCaptureConfig: z.lazy(() => marshalAutoCaptureConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    served_entities: d.servedEntities,
    served_models: d.servedModels,
    traffic_config: d.trafficConfig,
    auto_capture_config: d.autoCaptureConfig,
  }));

export const marshalPutInferenceEndpointRateLimitsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    rate_limits: d.rateLimits,
  }));

export const marshalPutInferenceEndpointRateLimitsResponseSchema: z.ZodType = z
  .object({
    rateLimits: z.array(z.lazy(() => marshalRateLimitSchema)).optional(),
  })
  .transform(d => ({
    rate_limits: d.rateLimits,
  }));

export const marshalPutPtEndpointConfigRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    config: z.lazy(() => marshalPtEndpointCoreConfigSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    config: d.config,
  }));

export const marshalRateLimitSchema: z.ZodType = z
  .object({
    calls: z.bigint().optional(),
    key: z.string().optional(),
    renewalPeriod: z.string().optional(),
  })
  .transform(d => ({
    calls: d.calls,
    key: d.key,
    renewal_period: d.renewalPeriod,
  }));

export const marshalRouteSchema: z.ZodType = z
  .object({
    servedModelName: z.string().optional(),
    trafficPercentage: z.number().int().optional(),
    servedEntityName: z.string().optional(),
  })
  .transform(d => ({
    served_model_name: d.servedModelName,
    traffic_percentage: d.trafficPercentage,
    served_entity_name: d.servedEntityName,
  }));

export const marshalServedModelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    externalModel: z.lazy(() => marshalExternalModelSchema).optional(),
    entityName: z.string().optional(),
    entityVersion: z.string().optional(),
    minProvisionedThroughput: z.number().int().optional(),
    maxProvisionedThroughput: z.number().int().optional(),
    minProvisionedConcurrency: z.number().int().optional(),
    maxProvisionedConcurrency: z.number().int().optional(),
    minReplicas: z.number().int().optional(),
    maxReplicas: z.number().int().optional(),
    workloadSize: z.string().optional(),
    provisionedModelUnits: z.bigint().optional(),
    burstScalingEnabled: z.boolean().optional(),
    scaleToZeroEnabled: z.boolean().optional(),
    modelName: z.string().optional(),
    modelVersion: z.string().optional(),
    environmentVars: z.record(z.string(), z.string()).optional(),
    instanceProfileArn: z.string().optional(),
    foundationModel: z.lazy(() => marshalFoundationModelSchema).optional(),
    state: z.lazy(() => marshalServedModelStateSchema).optional(),
    creator: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
  })
  .transform(d => ({
    name: d.name,
    external_model: d.externalModel,
    entity_name: d.entityName,
    entity_version: d.entityVersion,
    min_provisioned_throughput: d.minProvisionedThroughput,
    max_provisioned_throughput: d.maxProvisionedThroughput,
    min_provisioned_concurrency: d.minProvisionedConcurrency,
    max_provisioned_concurrency: d.maxProvisionedConcurrency,
    min_replicas: d.minReplicas,
    max_replicas: d.maxReplicas,
    workload_size: d.workloadSize,
    provisioned_model_units: d.provisionedModelUnits,
    burst_scaling_enabled: d.burstScalingEnabled,
    scale_to_zero_enabled: d.scaleToZeroEnabled,
    model_name: d.modelName,
    model_version: d.modelVersion,
    environment_vars: d.environmentVars,
    instance_profile_arn: d.instanceProfileArn,
    foundation_model: d.foundationModel,
    state: d.state,
    creator: d.creator,
    creation_timestamp: d.creationTimestamp,
  }));

export const marshalServedModelLiteSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    modelName: z.string().optional(),
    entityName: z.string().optional(),
    modelVersion: z.string().optional(),
    entityVersion: z.string().optional(),
    externalModel: z.lazy(() => marshalExternalModelSchema).optional(),
    foundationModel: z.lazy(() => marshalFoundationModelSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    model_name: d.modelName,
    entity_name: d.entityName,
    model_version: d.modelVersion,
    entity_version: d.entityVersion,
    external_model: d.externalModel,
    foundation_model: d.foundationModel,
  }));

export const marshalServedModelStateSchema: z.ZodType = z
  .object({
    deployment: z.string().optional(),
    deploymentStateMessage: z.string().optional(),
  })
  .transform(d => ({
    deployment: d.deployment,
    deployment_state_message: d.deploymentStateMessage,
  }));

export const marshalTelemetryConfigSchema: z.ZodType = z
  .object({
    telemetryProfile: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('telemetryProfileId'),
          telemetryProfileId: z.string(),
        }),
        z.object({
          $case: z.literal('tableNames'),
          tableNames: z.lazy(() => marshalUnityCatalogTableNamesSchema),
        }),
      ])
      .optional(),
    inferenceTableConfig: z
      .lazy(() => marshalTelemetryInferenceTableConfigSchema)
      .optional(),
    enabledTelemetryFeatures: z.array(z.string()).optional(),
  })
  .transform(d => ({
    ...(d.telemetryProfile?.$case === 'telemetryProfileId' && {
      telemetry_profile_id: d.telemetryProfile.telemetryProfileId,
    }),
    ...(d.telemetryProfile?.$case === 'tableNames' && {
      table_names: d.telemetryProfile.tableNames,
    }),
    inference_table_config: d.inferenceTableConfig,
    enabled_telemetry_features: d.enabledTelemetryFeatures,
  }));

export const marshalTelemetryInferenceTableConfigSchema: z.ZodType = z
  .object({
    samplingFraction: z.number().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    sampling_fraction: d.samplingFraction,
    name: d.name,
  }));

export const marshalTrafficConfigSchema: z.ZodType = z
  .object({
    routes: z.array(z.lazy(() => marshalRouteSchema)).optional(),
  })
  .transform(d => ({
    routes: d.routes,
  }));

export const marshalUnityCatalogTableNamesSchema: z.ZodType = z
  .object({
    logsTable: z.string().optional(),
    metricsTable: z.string().optional(),
    tracesTable: z.string().optional(),
    annotationsTable: z.string().optional(),
  })
  .transform(d => ({
    logs_table: d.logsTable,
    metrics_table: d.metricsTable,
    traces_table: d.tracesTable,
    annotations_table: d.annotationsTable,
  }));

export const marshalUpdateInferenceEndpointNotificationsRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      emailNotifications: z
        .lazy(() => marshalEmailNotificationsSchema)
        .optional(),
    })
    .transform(d => ({
      name: d.name,
      email_notifications: d.emailNotifications,
    }));

export const marshalUpdateInferenceEndpointNotificationsResponseSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      emailNotifications: z
        .lazy(() => marshalEmailNotificationsSchema)
        .optional(),
    })
    .transform(d => ({
      name: d.name,
      email_notifications: d.emailNotifications,
    }));

export const marshalUsageTrackingConfigSchema: z.ZodType = z
  .object({
    enabled: z.boolean().optional(),
  })
  .transform(d => ({
    enabled: d.enabled,
  }));

/** Converts Ai21LabsConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Ai21LabsConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: Ai21LabsConfig): string =>
    jsonBigint.stringify(marshalAi21LabsConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Ai21LabsConfig =>
    unmarshalAi21LabsConfigSchema.parse(parseJson(json)),
};

/** Converts AiGatewayConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiGatewayConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AiGatewayConfig): string =>
    jsonBigint.stringify(marshalAiGatewayConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiGatewayConfig =>
    unmarshalAiGatewayConfigSchema.parse(parseJson(json)),
};

/** Converts AiGatewayRateLimit messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiGatewayRateLimit = {
  /** Returns the JSON of the message. */
  toJson: (message: AiGatewayRateLimit): string =>
    jsonBigint.stringify(marshalAiGatewayRateLimitSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiGatewayRateLimit =>
    unmarshalAiGatewayRateLimitSchema.parse(parseJson(json)),
};

/** Converts AiGuardrailParameters messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiGuardrailParameters = {
  /** Returns the JSON of the message. */
  toJson: (message: AiGuardrailParameters): string =>
    jsonBigint.stringify(marshalAiGuardrailParametersSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiGuardrailParameters =>
    unmarshalAiGuardrailParametersSchema.parse(parseJson(json)),
};

/** Converts AiGuardrails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiGuardrails = {
  /** Returns the JSON of the message. */
  toJson: (message: AiGuardrails): string =>
    jsonBigint.stringify(marshalAiGuardrailsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiGuardrails =>
    unmarshalAiGuardrailsSchema.parse(parseJson(json)),
};

/** Converts AmazonBedrockConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AmazonBedrockConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AmazonBedrockConfig): string =>
    jsonBigint.stringify(marshalAmazonBedrockConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AmazonBedrockConfig =>
    unmarshalAmazonBedrockConfigSchema.parse(parseJson(json)),
};

/** Converts AnthropicConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AnthropicConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AnthropicConfig): string =>
    jsonBigint.stringify(marshalAnthropicConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AnthropicConfig =>
    unmarshalAnthropicConfigSchema.parse(parseJson(json)),
};

/** Converts ApiKeyAuth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApiKeyAuth = {
  /** Returns the JSON of the message. */
  toJson: (message: ApiKeyAuth): string =>
    jsonBigint.stringify(marshalApiKeyAuthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApiKeyAuth =>
    unmarshalApiKeyAuthSchema.parse(parseJson(json)),
};

/** Converts AutoCaptureConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutoCaptureConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: AutoCaptureConfig): string =>
    jsonBigint.stringify(marshalAutoCaptureConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutoCaptureConfig =>
    unmarshalAutoCaptureConfigSchema.parse(parseJson(json)),
};

/** Converts AutoCaptureState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutoCaptureState = {
  /** Returns the JSON of the message. */
  toJson: (message: AutoCaptureState): string =>
    jsonBigint.stringify(marshalAutoCaptureStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutoCaptureState =>
    unmarshalAutoCaptureStateSchema.parse(parseJson(json)),
};

/** Converts BearerTokenAuth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BearerTokenAuth = {
  /** Returns the JSON of the message. */
  toJson: (message: BearerTokenAuth): string =>
    jsonBigint.stringify(marshalBearerTokenAuthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BearerTokenAuth =>
    unmarshalBearerTokenAuthSchema.parse(parseJson(json)),
};

/** Converts CohereConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CohereConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: CohereConfig): string =>
    jsonBigint.stringify(marshalCohereConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CohereConfig =>
    unmarshalCohereConfigSchema.parse(parseJson(json)),
};

/** Converts CreateInferenceEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateInferenceEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateInferenceEndpointRequest): string =>
    jsonBigint.stringify(
      marshalCreateInferenceEndpointRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateInferenceEndpointRequest =>
    unmarshalCreateInferenceEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts CreatePtEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePtEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePtEndpointRequest): string =>
    jsonBigint.stringify(marshalCreatePtEndpointRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePtEndpointRequest =>
    unmarshalCreatePtEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts CustomProviderConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomProviderConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomProviderConfig): string =>
    jsonBigint.stringify(marshalCustomProviderConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomProviderConfig =>
    unmarshalCustomProviderConfigSchema.parse(parseJson(json)),
};

/** Converts DataPlaneInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataPlaneInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: DataPlaneInfo): string =>
    jsonBigint.stringify(marshalDataPlaneInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataPlaneInfo =>
    unmarshalDataPlaneInfoSchema.parse(parseJson(json)),
};

/** Converts DatabricksModelServingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DatabricksModelServingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: DatabricksModelServingConfig): string =>
    jsonBigint.stringify(
      marshalDatabricksModelServingConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DatabricksModelServingConfig =>
    unmarshalDatabricksModelServingConfigSchema.parse(parseJson(json)),
};

/** Converts DeleteInferenceEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInferenceEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInferenceEndpointRequest): string =>
    jsonBigint.stringify(
      marshalDeleteInferenceEndpointRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInferenceEndpointRequest =>
    unmarshalDeleteInferenceEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteInferenceEndpointResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInferenceEndpointResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInferenceEndpointResponse): string =>
    jsonBigint.stringify(
      marshalDeleteInferenceEndpointResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInferenceEndpointResponse =>
    unmarshalDeleteInferenceEndpointResponseSchema.parse(parseJson(json)),
};

/** Converts EmailNotifications messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EmailNotifications = {
  /** Returns the JSON of the message. */
  toJson: (message: EmailNotifications): string =>
    jsonBigint.stringify(marshalEmailNotificationsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EmailNotifications =>
    unmarshalEmailNotificationsSchema.parse(parseJson(json)),
};

/** Converts EndpointCoreConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointCoreConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointCoreConfig): string =>
    jsonBigint.stringify(marshalEndpointCoreConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointCoreConfig =>
    unmarshalEndpointCoreConfigSchema.parse(parseJson(json)),
};

/** Converts EndpointCoreConfigOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointCoreConfigOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointCoreConfigOutput): string =>
    jsonBigint.stringify(marshalEndpointCoreConfigOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointCoreConfigOutput =>
    unmarshalEndpointCoreConfigOutputSchema.parse(parseJson(json)),
};

/** Converts EndpointCoreConfigSummary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointCoreConfigSummary = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointCoreConfigSummary): string =>
    jsonBigint.stringify(marshalEndpointCoreConfigSummarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointCoreConfigSummary =>
    unmarshalEndpointCoreConfigSummarySchema.parse(parseJson(json)),
};

/** Converts EndpointTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EndpointTag = {
  /** Returns the JSON of the message. */
  toJson: (message: EndpointTag): string =>
    jsonBigint.stringify(marshalEndpointTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EndpointTag =>
    unmarshalEndpointTagSchema.parse(parseJson(json)),
};

/** Converts ExternalFunctionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalFunctionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalFunctionRequest): string =>
    jsonBigint.stringify(marshalExternalFunctionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalFunctionRequest =>
    unmarshalExternalFunctionRequestSchema.parse(parseJson(json)),
};

/** Converts ExternalModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExternalModel = {
  /** Returns the JSON of the message. */
  toJson: (message: ExternalModel): string =>
    jsonBigint.stringify(marshalExternalModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExternalModel =>
    unmarshalExternalModelSchema.parse(parseJson(json)),
};

/** Converts FallbackConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FallbackConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: FallbackConfig): string =>
    jsonBigint.stringify(marshalFallbackConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FallbackConfig =>
    unmarshalFallbackConfigSchema.parse(parseJson(json)),
};

/** Converts FoundationModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FoundationModel = {
  /** Returns the JSON of the message. */
  toJson: (message: FoundationModel): string =>
    jsonBigint.stringify(marshalFoundationModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FoundationModel =>
    unmarshalFoundationModelSchema.parse(parseJson(json)),
};

/** Converts GetExportEndpointMetricsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExportEndpointMetricsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExportEndpointMetricsRequest): string =>
    jsonBigint.stringify(
      marshalGetExportEndpointMetricsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExportEndpointMetricsRequest =>
    unmarshalGetExportEndpointMetricsRequestSchema.parse(parseJson(json)),
};

/** Converts GetInferenceEndpointRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetInferenceEndpointRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetInferenceEndpointRequest): string =>
    jsonBigint.stringify(
      marshalGetInferenceEndpointRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetInferenceEndpointRequest =>
    unmarshalGetInferenceEndpointRequestSchema.parse(parseJson(json)),
};

/** Converts GetInferenceEndpointSchemaRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetInferenceEndpointSchemaRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetInferenceEndpointSchemaRequest): string =>
    jsonBigint.stringify(
      marshalGetInferenceEndpointSchemaRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetInferenceEndpointSchemaRequest =>
    unmarshalGetInferenceEndpointSchemaRequestSchema.parse(parseJson(json)),
};

/** Converts GetServedModelBuildLogsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServedModelBuildLogsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServedModelBuildLogsRequest): string =>
    jsonBigint.stringify(
      marshalGetServedModelBuildLogsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServedModelBuildLogsRequest =>
    unmarshalGetServedModelBuildLogsRequestSchema.parse(parseJson(json)),
};

/** Converts GetServedModelBuildLogsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServedModelBuildLogsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServedModelBuildLogsResponse): string =>
    jsonBigint.stringify(
      marshalGetServedModelBuildLogsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServedModelBuildLogsResponse =>
    unmarshalGetServedModelBuildLogsResponseSchema.parse(parseJson(json)),
};

/** Converts GetServedModelLogsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServedModelLogsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServedModelLogsRequest): string =>
    jsonBigint.stringify(marshalGetServedModelLogsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServedModelLogsRequest =>
    unmarshalGetServedModelLogsRequestSchema.parse(parseJson(json)),
};

/** Converts GetServedModelLogsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServedModelLogsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServedModelLogsResponse): string =>
    jsonBigint.stringify(
      marshalGetServedModelLogsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServedModelLogsResponse =>
    unmarshalGetServedModelLogsResponseSchema.parse(parseJson(json)),
};

/** Converts GoogleCloudVertexAiConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GoogleCloudVertexAiConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: GoogleCloudVertexAiConfig): string =>
    jsonBigint.stringify(marshalGoogleCloudVertexAiConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GoogleCloudVertexAiConfig =>
    unmarshalGoogleCloudVertexAiConfigSchema.parse(parseJson(json)),
};

/** Converts InferenceEndpoint messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InferenceEndpoint = {
  /** Returns the JSON of the message. */
  toJson: (message: InferenceEndpoint): string =>
    jsonBigint.stringify(marshalInferenceEndpointSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InferenceEndpoint =>
    unmarshalInferenceEndpointSchema.parse(parseJson(json)),
};

/** Converts InferenceEndpointDetailed messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InferenceEndpointDetailed = {
  /** Returns the JSON of the message. */
  toJson: (message: InferenceEndpointDetailed): string =>
    jsonBigint.stringify(marshalInferenceEndpointDetailedSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InferenceEndpointDetailed =>
    unmarshalInferenceEndpointDetailedSchema.parse(parseJson(json)),
};

/** Converts InferenceEndpointState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InferenceEndpointState = {
  /** Returns the JSON of the message. */
  toJson: (message: InferenceEndpointState): string =>
    jsonBigint.stringify(marshalInferenceEndpointStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InferenceEndpointState =>
    unmarshalInferenceEndpointStateSchema.parse(parseJson(json)),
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

/** Converts ListInferenceEndpointsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInferenceEndpointsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInferenceEndpointsRequest): string =>
    jsonBigint.stringify(
      marshalListInferenceEndpointsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInferenceEndpointsRequest =>
    unmarshalListInferenceEndpointsRequestSchema.parse(parseJson(json)),
};

/** Converts ListInferenceEndpointsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInferenceEndpointsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInferenceEndpointsResponse): string =>
    jsonBigint.stringify(
      marshalListInferenceEndpointsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInferenceEndpointsResponse =>
    unmarshalListInferenceEndpointsResponseSchema.parse(parseJson(json)),
};

/** Converts ModelDataPlaneInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelDataPlaneInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelDataPlaneInfo): string =>
    jsonBigint.stringify(marshalModelDataPlaneInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelDataPlaneInfo =>
    unmarshalModelDataPlaneInfoSchema.parse(parseJson(json)),
};

/** Converts OpenAiConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OpenAiConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: OpenAiConfig): string =>
    jsonBigint.stringify(marshalOpenAiConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OpenAiConfig =>
    unmarshalOpenAiConfigSchema.parse(parseJson(json)),
};

/** Converts PaLmConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PaLmConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PaLmConfig): string =>
    jsonBigint.stringify(marshalPaLmConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PaLmConfig =>
    unmarshalPaLmConfigSchema.parse(parseJson(json)),
};

/** Converts PatchInferenceEndpointTagsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchInferenceEndpointTagsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchInferenceEndpointTagsRequest): string =>
    jsonBigint.stringify(
      marshalPatchInferenceEndpointTagsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchInferenceEndpointTagsRequest =>
    unmarshalPatchInferenceEndpointTagsRequestSchema.parse(parseJson(json)),
};

/** Converts PatchInferenceEndpointTagsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchInferenceEndpointTagsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchInferenceEndpointTagsResponse): string =>
    jsonBigint.stringify(
      marshalPatchInferenceEndpointTagsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchInferenceEndpointTagsResponse =>
    unmarshalPatchInferenceEndpointTagsResponseSchema.parse(parseJson(json)),
};

/** Converts PatchInferenceEndpointTelemetryConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PatchInferenceEndpointTelemetryConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PatchInferenceEndpointTelemetryConfigRequest): string =>
    jsonBigint.stringify(
      marshalPatchInferenceEndpointTelemetryConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PatchInferenceEndpointTelemetryConfigRequest =>
    unmarshalPatchInferenceEndpointTelemetryConfigRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts PayloadTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PayloadTable = {
  /** Returns the JSON of the message. */
  toJson: (message: PayloadTable): string =>
    jsonBigint.stringify(marshalPayloadTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PayloadTable =>
    unmarshalPayloadTableSchema.parse(parseJson(json)),
};

/** Converts PendingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PendingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PendingConfig): string =>
    jsonBigint.stringify(marshalPendingConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PendingConfig =>
    unmarshalPendingConfigSchema.parse(parseJson(json)),
};

/** Converts PiiSettings messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PiiSettings = {
  /** Returns the JSON of the message. */
  toJson: (message: PiiSettings): string =>
    jsonBigint.stringify(marshalPiiSettingsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PiiSettings =>
    unmarshalPiiSettingsSchema.parse(parseJson(json)),
};

/** Converts PtEndpointCoreConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PtEndpointCoreConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: PtEndpointCoreConfig): string =>
    jsonBigint.stringify(marshalPtEndpointCoreConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PtEndpointCoreConfig =>
    unmarshalPtEndpointCoreConfigSchema.parse(parseJson(json)),
};

/** Converts PtServedModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PtServedModel = {
  /** Returns the JSON of the message. */
  toJson: (message: PtServedModel): string =>
    jsonBigint.stringify(marshalPtServedModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PtServedModel =>
    unmarshalPtServedModelSchema.parse(parseJson(json)),
};

/** Converts PutInferenceEndpointAiGatewayRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutInferenceEndpointAiGatewayRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutInferenceEndpointAiGatewayRequest): string =>
    jsonBigint.stringify(
      marshalPutInferenceEndpointAiGatewayRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutInferenceEndpointAiGatewayRequest =>
    unmarshalPutInferenceEndpointAiGatewayRequestSchema.parse(parseJson(json)),
};

/** Converts PutInferenceEndpointAiGatewayResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutInferenceEndpointAiGatewayResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PutInferenceEndpointAiGatewayResponse): string =>
    jsonBigint.stringify(
      marshalPutInferenceEndpointAiGatewayResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutInferenceEndpointAiGatewayResponse =>
    unmarshalPutInferenceEndpointAiGatewayResponseSchema.parse(parseJson(json)),
};

/** Converts PutInferenceEndpointConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutInferenceEndpointConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutInferenceEndpointConfigRequest): string =>
    jsonBigint.stringify(
      marshalPutInferenceEndpointConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutInferenceEndpointConfigRequest =>
    unmarshalPutInferenceEndpointConfigRequestSchema.parse(parseJson(json)),
};

/** Converts PutInferenceEndpointRateLimitsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutInferenceEndpointRateLimitsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutInferenceEndpointRateLimitsRequest): string =>
    jsonBigint.stringify(
      marshalPutInferenceEndpointRateLimitsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutInferenceEndpointRateLimitsRequest =>
    unmarshalPutInferenceEndpointRateLimitsRequestSchema.parse(parseJson(json)),
};

/** Converts PutInferenceEndpointRateLimitsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutInferenceEndpointRateLimitsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: PutInferenceEndpointRateLimitsResponse): string =>
    jsonBigint.stringify(
      marshalPutInferenceEndpointRateLimitsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutInferenceEndpointRateLimitsResponse =>
    unmarshalPutInferenceEndpointRateLimitsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts PutPtEndpointConfigRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PutPtEndpointConfigRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PutPtEndpointConfigRequest): string =>
    jsonBigint.stringify(
      marshalPutPtEndpointConfigRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PutPtEndpointConfigRequest =>
    unmarshalPutPtEndpointConfigRequestSchema.parse(parseJson(json)),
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

/** Converts Route messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Route = {
  /** Returns the JSON of the message. */
  toJson: (message: Route): string =>
    jsonBigint.stringify(marshalRouteSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Route =>
    unmarshalRouteSchema.parse(parseJson(json)),
};

/** Converts ServedModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServedModel = {
  /** Returns the JSON of the message. */
  toJson: (message: ServedModel): string =>
    jsonBigint.stringify(marshalServedModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServedModel =>
    unmarshalServedModelSchema.parse(parseJson(json)),
};

/** Converts ServedModelLite messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServedModelLite = {
  /** Returns the JSON of the message. */
  toJson: (message: ServedModelLite): string =>
    jsonBigint.stringify(marshalServedModelLiteSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServedModelLite =>
    unmarshalServedModelLiteSchema.parse(parseJson(json)),
};

/** Converts ServedModelState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServedModelState = {
  /** Returns the JSON of the message. */
  toJson: (message: ServedModelState): string =>
    jsonBigint.stringify(marshalServedModelStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServedModelState =>
    unmarshalServedModelStateSchema.parse(parseJson(json)),
};

/** Converts TelemetryConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TelemetryConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: TelemetryConfig): string =>
    jsonBigint.stringify(marshalTelemetryConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TelemetryConfig =>
    unmarshalTelemetryConfigSchema.parse(parseJson(json)),
};

/** Converts TelemetryInferenceTableConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TelemetryInferenceTableConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: TelemetryInferenceTableConfig): string =>
    jsonBigint.stringify(
      marshalTelemetryInferenceTableConfigSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TelemetryInferenceTableConfig =>
    unmarshalTelemetryInferenceTableConfigSchema.parse(parseJson(json)),
};

/** Converts TrafficConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TrafficConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: TrafficConfig): string =>
    jsonBigint.stringify(marshalTrafficConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TrafficConfig =>
    unmarshalTrafficConfigSchema.parse(parseJson(json)),
};

/** Converts UnityCatalogTableNames messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UnityCatalogTableNames = {
  /** Returns the JSON of the message. */
  toJson: (message: UnityCatalogTableNames): string =>
    jsonBigint.stringify(marshalUnityCatalogTableNamesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UnityCatalogTableNames =>
    unmarshalUnityCatalogTableNamesSchema.parse(parseJson(json)),
};

/** Converts UpdateInferenceEndpointNotificationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateInferenceEndpointNotificationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateInferenceEndpointNotificationsRequest): string =>
    jsonBigint.stringify(
      marshalUpdateInferenceEndpointNotificationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateInferenceEndpointNotificationsRequest =>
    unmarshalUpdateInferenceEndpointNotificationsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateInferenceEndpointNotificationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateInferenceEndpointNotificationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateInferenceEndpointNotificationsResponse): string =>
    jsonBigint.stringify(
      marshalUpdateInferenceEndpointNotificationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateInferenceEndpointNotificationsResponse =>
    unmarshalUpdateInferenceEndpointNotificationsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UsageTrackingConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UsageTrackingConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: UsageTrackingConfig): string =>
    jsonBigint.stringify(marshalUsageTrackingConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UsageTrackingConfig =>
    unmarshalUsageTrackingConfigSchema.parse(parseJson(json)),
};
