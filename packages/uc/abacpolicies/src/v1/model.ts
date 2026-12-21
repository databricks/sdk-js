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
export const PolicyType = {
  /** For detecting field not being set to a supported value */
  POLICY_TYPE_UNSPECIFIED: 'POLICY_TYPE_UNSPECIFIED',
  POLICY_TYPE_ROW_FILTER: 'POLICY_TYPE_ROW_FILTER',
  POLICY_TYPE_COLUMN_MASK: 'POLICY_TYPE_COLUMN_MASK',
  POLICY_TYPE_DENY: 'POLICY_TYPE_DENY',
  POLICY_TYPE_GRANT: 'POLICY_TYPE_GRANT',
  POLICY_TYPE_SERVICE: 'POLICY_TYPE_SERVICE',
} as const;
export type PolicyType =
  | (typeof PolicyType)[keyof typeof PolicyType]
  | (string & {});

/** The type of Unity Catalog securable. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SecurableType = {
  CATALOG: 'CATALOG',
  SCHEMA: 'SCHEMA',
  TABLE: 'TABLE',
  STORAGE_CREDENTIAL: 'STORAGE_CREDENTIAL',
  EXTERNAL_LOCATION: 'EXTERNAL_LOCATION',
  FUNCTION: 'FUNCTION',
  SHARE: 'SHARE',
  PROVIDER: 'PROVIDER',
  RECIPIENT: 'RECIPIENT',
  CLEAN_ROOM: 'CLEAN_ROOM',
  METASTORE: 'METASTORE',
  PIPELINE: 'PIPELINE',
  VOLUME: 'VOLUME',
  CONNECTION: 'CONNECTION',
  CREDENTIAL: 'CREDENTIAL',
  EXTERNAL_METADATA: 'EXTERNAL_METADATA',
  /** TODO: [UC-2980] Staging tables aren't full-fleged securables yet. */
  STAGING_TABLE: 'STAGING_TABLE',
  MODEL: 'MODEL',
  MODEL_SERVICE: 'MODEL_SERVICE',
  MCP_SERVICE: 'MCP_SERVICE',
  MODEL_PROVIDER_SERVICE: 'MODEL_PROVIDER_SERVICE',
  AGENT_SERVICE: 'AGENT_SERVICE',
  SKILL: 'SKILL',
  /** A Feature Store feature in Unity Catalog. Three-level namespace catalog.schema.feature. */
  FEATURE: 'FEATURE',
} as const;
export type SecurableType =
  | (typeof SecurableType)[keyof typeof SecurableType]
  | (string & {});

/** Action taken when a service policy detects a violation. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceOptions_Action = {
  /** Rejects the request or response. */
  BLOCK: 'BLOCK',
  /** Asks the user to approve the MCP tool call before it runs. */
  ASK: 'ASK',
  /** Masks the detected data and lets the invocation continue. */
  MASK: 'MASK',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ServiceOptions_Action =
  | (typeof ServiceOptions_Action)[keyof typeof ServiceOptions_Action]
  | (string & {});

/** Databricks-provided guardrails. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceOptions_Builtin_LlmJudge_Guardrail = {
  /** Detects unsafe or harmful content. */
  UNSAFE_CONTENT: 'UNSAFE_CONTENT',
  /**
   * Detects attempts to bypass safety instructions. On model services and model provider
   * services, runs only in the PRE_CALL phase.
   */
  JAILBREAK: 'JAILBREAK',
  /**
   * Detects hallucinated content in responses. Runs only in the POST_CALL phase. Not
   * supported for MCP services.
   */
  HALLUCINATION: 'HALLUCINATION',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ServiceOptions_Builtin_LlmJudge_Guardrail =
  | (typeof ServiceOptions_Builtin_LlmJudge_Guardrail)[keyof typeof ServiceOptions_Builtin_LlmJudge_Guardrail]
  | (string & {});

/** Point in the service invocation at which the policy runs. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceOptions_ExecutionPhase = {
  /** Runs on the request before it is sent to the model or tool. */
  PRE_CALL: 'PRE_CALL',
  /** Runs on the response before it is returned to the client. */
  POST_CALL: 'POST_CALL',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ServiceOptions_ExecutionPhase =
  | (typeof ServiceOptions_ExecutionPhase)[keyof typeof ServiceOptions_ExecutionPhase]
  | (string & {});

/** Whether policy outcomes affect the invocation or are only recorded. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceOptions_Mode = {
  /** Applies the policy outcome to the invocation. */
  ENFORCE: 'ENFORCE',
  /** Evaluates the policy and records the outcome without applying it. */
  LOG: 'LOG',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ServiceOptions_Mode =
  | (typeof ServiceOptions_Mode)[keyof typeof ServiceOptions_Mode]
  | (string & {});

/** Streaming evaluation modes for POST_CALL policies. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ServiceOptions_StreamMode = {
  /** Evaluates and approves response windows before releasing them to the client. */
  WINDOWED_SYNC: 'WINDOWED_SYNC',
  /** Waits for the complete response before evaluating POST_CALL policies. */
  FULLY_BUFFERED: 'FULLY_BUFFERED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ServiceOptions_StreamMode =
  | (typeof ServiceOptions_StreamMode)[keyof typeof ServiceOptions_StreamMode]
  | (string & {});

export interface ColumnMaskOptions {
  /**
   * The fully qualified name of the column mask function.
   * The function is called on each row of the target table.
   * The function's first argument and its return type should match the type of the masked column.
   * Required on create and update.
   */
  functionName?: string | undefined;
  /**
   * The alias of the column to be masked. The alias must refer to one of matched columns.
   * The values of the column is passed to the column mask function as the first argument.
   * Required on create and update.
   */
  onColumn?: string | undefined;
  /**
   * Optional list of column aliases or constant literals to be passed as additional arguments to the column mask function.
   * The type of each column should match the positional argument of the column mask function.
   */
  using?: FunctionArgument[] | undefined;
}

/** Extracts the value of a column-level tag: get_column_tag_value(col, "tagKey"). */
export interface ColumnTagValueExtraction {
  /** The alias from MATCH COLUMNS that identifies the column. */
  columnAlias?: string | undefined;
  /** 1024 matches the max_length on FunctionArgument.constant above. */
  tagKey?: string | undefined;
}

export interface CreatePolicyRequest {
  /** Required. The policy to create. */
  policyInfo?: PolicyInfo | undefined;
}

export interface DeletePolicyRequest {
  /** Required. The type of the securable to delete the policy from. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of the securable to delete the policy from. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to delete */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePolicyResponse {}

export interface DenyOptions {
  /**
   * List of privileges to deny.
   * When any of these privileges are requested, the policy will deny access
   * if the principal and condition match.
   * Required on create and update.
   */
  privileges?: string[] | undefined;
}

/**
 * An expression that is evaluated at query time against per-request context.
 * New variants (e.g., identity attributes) are added as additional oneof cases.
 */
export interface FunctionArgExpression {
  expr?:
    | {
        $case: 'tagIntrospection';
        /** An expression that introspects tags at query time. */
        tagIntrospection: TagIntrospectionExpression;
      }
    | undefined;
}

export interface FunctionArgument {
  /** A positional argument pass to a row filter or column mask function. */
  arg?:
    | {
        $case: 'alias';
        /** The alias of a matched column. */
        alias: string;
      }
    | {
        $case: 'constant';
        /** A constant literal. */
        constant: string;
      }
    | {
        $case: 'functionArgExpression';
        /**
         * An expression evaluated at query time. Wraps per-request expression variants
         * (e.g., tag introspection) so new variants can be added without extending the
         * FunctionArgument oneof.
         */
        functionArgExpression: FunctionArgExpression;
      }
    | undefined;
}

export interface GetPolicyRequest {
  /** Required. The type of the securable to retrieve the policy for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of securable to retrieve policy for. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to retrieve. */
  name?: string | undefined;
}

/** A governed tag referenced by a policy condition. */
export interface GovernedTagReference {
  /** The governed tag key. */
  tagKey?: string | undefined;
  /** The governed tag value, when the policy references a specific value. */
  tagValue?: string | undefined;
}

export interface GrantOptions {
  /**
   * List of privileges to grant.
   * When any of these privileges are requested, the policy will grant access
   * if the principal and condition match.
   * Required on create and update.
   */
  privileges?: string[] | undefined;
}

export interface ListPoliciesRequest {
  /** Required. The type of the securable to list policies for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of securable to list policies for. */
  onSecurableFullname?: string | undefined;
  /**
   * Optional. Whether to include policies defined on parent securables.
   * By default, the inherited policies are not included.
   */
  includeInherited?: boolean | undefined;
  /**
   * Optional.  Maximum number of policies to return on a single page (page length).
   * - When not set or set to 0, the page length is set to a server configured value (recommended);
   * - When set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   */
  maxResults?: number | undefined;
  /** Optional. Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListPoliciesResponse {
  /** The list of retrieved policies. */
  policies?: PolicyInfo[] | undefined;
  /**
   * Optional opaque token for continuing pagination. `page_token` should be set to this value for
   * the next request to retrieve the next page of results.
   */
  nextPageToken?: string | undefined;
}

export interface MatchColumn {
  /** The condition expression used to match a table column. */
  condition?: string | undefined;
  /** Optional alias of the matched column. */
  alias?: string | undefined;
}

export interface PolicyInfo {
  /** Unique identifier of the policy. This field is output only and is generated by the system. */
  id?: string | undefined;
  /**
   * Type of the securable on which the policy is defined. Supported types depend on
   * `policy_type`:
   * - Row filter and column mask policies support `METASTORE`, `CATALOG`, `SCHEMA` and `TABLE`.
   * - Grant and deny policies support `METASTORE`, `CATALOG`, `SCHEMA`, `MODEL`,
   * `MODEL_SERVICE`, `MODEL_PROVIDER_SERVICE`, `MCP_SERVICE`, `AGENT_SERVICE` and `SKILL`.
   * - Service policies support `METASTORE`, `CATALOG`, `SCHEMA`, `MODEL_SERVICE`,
   * `MODEL_PROVIDER_SERVICE` and `MCP_SERVICE`.
   * Required on create.
   */
  onSecurableType?: SecurableType | undefined;
  /**
   * Full name of the securable on which the policy is defined.
   * Required on create.
   */
  onSecurableFullname?: string | undefined;
  /**
   * Name of the policy. Required on create and optional on update.
   * To rename the policy, set `name` to a different value on update.
   */
  name?: string | undefined;
  /** Optional description of the policy. */
  comment?: string | undefined;
  /**
   * List of user or group names that the policy applies to.
   * Required on create and optional on update.
   */
  toPrincipals?: string[] | undefined;
  /** Optional list of user or group names that should be excluded from the policy. */
  exceptPrincipals?: string[] | undefined;
  /**
   * Type of securables that the policy should take effect on.
   * Required on create and optional on update.
   */
  forSecurableType?: SecurableType | undefined;
  /** Optional condition when the policy should take effect. */
  whenCondition?: string | undefined;
  /** Type of the policy. Required on create. */
  policyType?: PolicyType | undefined;
  /**
   * (--[Create:REQ Update:OPT] Type-specific options for the Policy--)
   * Type-specific options for the policy.
   */
  options?:
    | {
        $case: 'rowFilter';
        /**
         * Options for row filter policies. Valid only if `policy_type` is `POLICY_TYPE_ROW_FILTER`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        rowFilter: RowFilterOptions;
      }
    | {
        $case: 'columnMask';
        /**
         * Options for column mask policies. Valid only if `policy_type` is `POLICY_TYPE_COLUMN_MASK`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        columnMask: ColumnMaskOptions;
      }
    | {
        $case: 'deny';
        /**
         * Options for deny policies. Valid only if `policy_type` is `POLICY_TYPE_DENY`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        deny: DenyOptions;
      }
    | {
        $case: 'grant';
        /**
         * Options for grant policies. Valid only if `policy_type` is `POLICY_TYPE_GRANT`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        grant: GrantOptions;
      }
    | {
        $case: 'service';
        /**
         * Options for service policies. Valid only if `policy_type` is `POLICY_TYPE_SERVICE`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        service: ServiceOptions;
      }
    | undefined;
  /**
   * Optional list of condition expressions used to match table columns.
   * Only valid when `for_securable_type` is `TABLE`.
   * When specified, the policy only applies to tables whose columns satisfy all match conditions.
   */
  matchColumns?: MatchColumn[] | undefined;
  /** Time at which the policy was created, in epoch milliseconds. Output only. */
  createdAt?: bigint | undefined;
  /** Username of the user who created the policy. Output only. */
  createdBy?: string | undefined;
  /** Time at which the policy was last modified, in epoch milliseconds. Output only. */
  updatedAt?: bigint | undefined;
  /** Username of the user who last modified the policy. Output only. */
  updatedBy?: string | undefined;
  /** Governed tag keys and values referenced by this policy's conditions and function arguments. Output only. */
  governedTags?: GovernedTagReference[] | undefined;
}

export interface RowFilterOptions {
  /**
   * The fully qualified name of the row filter function.
   * The function is called on each row of the target table. It should return a boolean value
   * indicating whether the row should be visible to the user.
   * Required on create and update.
   */
  functionName?: string | undefined;
  /**
   * Optional list of column aliases or constant literals to be passed as arguments to the row filter function.
   * The type of each column should match the positional argument of the row filter function.
   */
  using?: FunctionArgument[] | undefined;
}

/**
 * LINT.IfChange(service_policy_limits)
 * Configuration of a service policy, which evaluates requests to and responses from model services,
 * model provider services, and MCP services. Exactly one of `builtin`, `custom`, or `external` is
 * required.
 */
export interface ServiceOptions {
  policy?:
    | {
        $case: 'builtin';
        /** A Databricks-provided policy. */
        builtin: ServiceOptions_Builtin;
      }
    | {
        $case: 'custom';
        /** A user-defined policy, such as a Unity Catalog function or an LLM judge with your prompt. */
        custom: ServiceOptions_Custom;
      }
    | {
        $case: 'external';
        /** A policy evaluated by a partner or another external provider. */
        external: ServiceOptions_External;
      }
    | undefined;
  /**
   * Order in which policies that apply to the same invocation run, from 1 to 100. Lower ranks run
   * first on the request and last on the response. If unset, the policy runs after all ranked
   * policies on the request and before them on the response.
   */
  rank?: number | undefined;
  /**
   * Invocation phases in which the policy runs. Required for every policy except SQL and Python
   * function policies, which always run in both PRE_CALL and POST_CALL and distinguish them with
   * `event.type`; for those, leave it unset or specify both.
   */
  phases?: ServiceOptions_ExecutionPhase[] | undefined;
  /** Whether policy outcomes are enforced or only recorded. */
  mode?: ServiceOptions_Mode | undefined;
  /**
   * Conversation history made available to the policy evaluator. Supported only for policies on
   * model services and model provider services, and requires the PRE_CALL phase unless the policy
   * is external. Not supported for sensitive-data or HALLUCINATION policies.
   *
   * How the window applies depends on the policy:
   * - LLM judges (built-in and custom) evaluate the windowed conversation in PRE_CALL. In
   * POST_CALL they evaluate only the response.
   * - External policies receive the model request trimmed to the window, in both phases.
   * - SQL and Python functions receive the windowed conversation in `event.context.conversation`,
   * in both phases. The rest of `event` is not trimmed.
   *
   * If unset, the entire conversation is made available, the same as an empty window.
   */
  conversationWindow?: ServiceOptions_ConversationWindow | undefined;
  /**
   * How POST_CALL policies are evaluated on streamed responses. If unset, responses use full
   * response evaluation (FULLY_BUFFERED) and do not stream. Applies when the policy and request
   * support streaming evaluation. Not supported for policies on MCP services.
   */
  streamMode?: ServiceOptions_StreamMode | undefined;
}

/** A Databricks-provided policy. Exactly one option is required. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Builtin {
  options?:
    | {
        $case: 'llmJudge';
        /** A Databricks-provided LLM judge. */
        llmJudge: ServiceOptions_Builtin_LlmJudge;
      }
    | {
        $case: 'sensitiveData';
        /** Deterministic sensitive-data detection. */
        sensitiveData: ServiceOptions_Builtin_SensitiveData;
      }
    | undefined;
}

/** A Databricks-provided LLM judge that checks requests or responses for a guardrail. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Builtin_LlmJudge {
  /** Databricks-provided guardrail to run. */
  guardrail?: ServiceOptions_Builtin_LlmJudge_Guardrail | undefined;
  /**
   * Resource name of the model service that evaluates the request or response, in the form
   * `model-services/{catalog}.{schema}.{model_service}`.
   */
  modelServiceName?: string | undefined;
  /**
   * Whether the referenced model service has been deleted or can no longer be found. If its
   * name can no longer be determined, `model_service_name` is empty.
   */
  isDeleted?: boolean | undefined;
}

/** Detects selected categories of sensitive data in requests or responses. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Builtin_SensitiveData {
  /**
   * One to 15 data classifiers to apply. Classifier names must be unique.
   * A PATCH request that selects only `service.builtin.sensitive_data.action` in the update
   * mask can omit this field. The policy keeps its stored classifiers.
   */
  classifiers?: ServiceOptions_Builtin_SensitiveData_Classifier[] | undefined;
  /**
   * Action taken when a selected data category is detected: BLOCK, MASK, or ASK. ASK is
   * supported only for MCP services and only in the PRE_CALL phase.
   */
  action?: ServiceOptions_Action | undefined;
}

/** A data classifier that detects one category of sensitive data. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Builtin_SensitiveData_Classifier {
  /**
   * Resource name of a built-in data classifier, in the form
   * `classifiers/system.data_classification.{classifier}`, such as
   * `classifiers/system.data_classification.us_ssn`. The classifier name must be lowercase.
   */
  classifierName?: string | undefined;
}

/** Limits the conversation history supplied to the policy evaluator. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_ConversationWindow {
  /**
   * Maximum number of recent conversation turns made available to the evaluator, from 1 to 100.
   * Unset means the entire conversation.
   */
  maxTurns?: number | undefined;
}

/**
 * A user-defined policy. Exactly one of `llm_judge`, `sql_function`, or `python_function` is
 * required.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Custom {
  handler?:
    | {
        $case: 'llmJudge';
        /** A Unity Catalog model service that evaluates requests or responses against your prompt. */
        llmJudge: ServiceOptions_Custom_LlmJudge;
      }
    | {
        $case: 'sqlFunction';
        /** A SQL Unity Catalog function. */
        sqlFunction: ServiceOptions_Custom_SqlFunction;
      }
    | {
        $case: 'pythonFunction';
        /** A Python Unity Catalog function. */
        pythonFunction: ServiceOptions_Custom_PythonFunction;
      }
    | undefined;
}

/** A Unity Catalog model service that evaluates requests or responses against your prompt. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Custom_LlmJudge {
  /**
   * Resource name of the model service that evaluates the request or response, in the form
   * `model-services/{catalog}.{schema}.{model_service}`.
   */
  modelServiceName?: string | undefined;
  /** Policy prompt evaluated by the LLM judge. Must not exceed 8 KiB. */
  prompt?: string | undefined;
  /**
   * Action taken when the judge detects a violation: BLOCK or ASK. ASK is supported only
   * for MCP services and only in the PRE_CALL phase.
   */
  action?: ServiceOptions_Action | undefined;
  /**
   * Whether the referenced model service has been deleted or can no longer be found. If its
   * name can no longer be determined, `model_service_name` is empty.
   */
  isDeleted?: boolean | undefined;
}

/** A Python Unity Catalog function that evaluates the policy event. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Custom_PythonFunction {
  /**
   * Resource name of the existing Python Unity Catalog function, in the form
   * `functions/{catalog}.{schema}.{function}`.
   */
  functionName?: string | undefined;
  /**
   * Whether the referenced function has been deleted or can no longer be found. If its name
   * can no longer be determined, `function_name` is empty.
   */
  isDeleted?: boolean | undefined;
  /**
   * Configuration supplied to the Python function as its `config` argument. Up to 32 entries
   * with keys of up to 256 characters; the serialized configuration must not exceed 8 KiB.
   */
  config?: Record<string, string> | undefined;
}

/**
 * A SQL Unity Catalog function that evaluates the policy event. Model-service events expose
 * `context.message`; MCP-service events expose `context.tool`.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_Custom_SqlFunction {
  /**
   * Resource name of the existing Unity Catalog function, in the form
   * `functions/{catalog}.{schema}.{function}`. The function must take one VARIANT parameter
   * (`event`) or two (`event`, `config`) and return VARIANT or STRUCT.
   */
  functionName?: string | undefined;
  /**
   * Whether the referenced function has been deleted or can no longer be found. If its name
   * can no longer be determined, `function_name` is empty.
   */
  isDeleted?: boolean | undefined;
}

/** A policy evaluated by an external provider, called through a Unity Catalog connection. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ServiceOptions_External {
  /**
   * Resource name of the Unity Catalog connection used to call the external provider, in the form
   * `connections/{catalog}.{schema}.{connection}`.
   */
  connectionName?: string | undefined;
  /** Provider-specific configuration supplied on every evaluation, as a JSON object. */
  policyConfig?: string | undefined;
  /** Subpath appended to the connection's base URL. If unset, `/` is used. */
  path?: string | undefined;
  /** Maximum external evaluation time, from 1ms to 10s. If unset, 5 seconds is used. */
  timeout?: Temporal.Duration | undefined;
  /**
   * Whether the referenced connection has been deleted or can no longer be found. If its name
   * can no longer be determined, `connection_name` is empty.
   */
  isDeleted?: boolean | undefined;
}

/** An expression that introspects tags at query time. */
export interface TagIntrospectionExpression {
  /** The tag introspection variant to evaluate at query time. */
  expr?:
    | {
        $case: 'tagValue';
        /** Extracts the value of a securable-level tag. */
        tagValue: TagValueExtraction;
      }
    | {
        $case: 'columnTagValue';
        /** Extracts the value of a column-level tag. */
        columnTagValue: ColumnTagValueExtraction;
      }
    | undefined;
}

/** Extracts the value of a securable-level tag: get_tag_value("tagKey"). */
export interface TagValueExtraction {
  /** 1024 matches the max_length on FunctionArgument.constant above. */
  tagKey?: string | undefined;
}

export interface UpdatePolicyRequest {
  /** Required. The type of the securable to update the policy for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of the securable to update the policy for. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to update. */
  name?: string | undefined;
  /**
   * Optional fields to update. This is the request body for updating a policy.
   * Use the `update_mask` field to specify which fields in the request are updated.
   * - If `update_mask` is unset, only the fields set in the request are updated.
   * - If `update_mask` is empty, none of the request is applied.
   * - If `update_mask` is "*", the request must set `for_securable_type`, `policy_type` and
   * `to_principals`. Fields the request leaves out keep their stored values.
   * - If `update_mask` lists fields, only those fields are updated. A listed `comment`,
   * `except_principals`, `when_condition` or `match_columns` that the request leaves out is
   * cleared.
   */
  policyInfo?: PolicyInfo | undefined;
  /**
   * Optional. The update mask field for specifying user intentions on which
   * fields to update in the request.
   */
  updateMask?: FieldMask<PolicyInfo> | undefined;
}

export const unmarshalColumnMaskOptionsSchema: z.ZodType<ColumnMaskOptions> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using: z
      .array(z.lazy(() => unmarshalFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    onColumn: d.on_column,
    using: d.using,
  }));

export const unmarshalColumnTagValueExtractionSchema: z.ZodType<ColumnTagValueExtraction> =
  z
    .object({
      column_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columnAlias: d.column_alias,
      tagKey: d.tag_key,
    }));

export const unmarshalCreatePolicyRequestSchema: z.ZodType<CreatePolicyRequest> =
  z
    .object({
      policy_info: z
        .lazy(() => unmarshalPolicyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyInfo: d.policy_info,
    }));

export const unmarshalDeletePolicyRequestSchema: z.ZodType<DeletePolicyRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      name: d.name,
    }));

export const unmarshalDeletePolicyResponseSchema: z.ZodType<DeletePolicyResponse> =
  z.object({});

export const unmarshalDenyOptionsSchema: z.ZodType<DenyOptions> = z
  .object({
    privileges: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const unmarshalFunctionArgExpressionSchema: z.ZodType<FunctionArgExpression> =
  z
    .object({
      tag_introspection: z
        .lazy(() => unmarshalTagIntrospectionExpressionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      expr:
        d.tag_introspection !== undefined
          ? {
              $case: 'tagIntrospection' as const,
              tagIntrospection: d.tag_introspection,
            }
          : undefined,
    }));

export const unmarshalFunctionArgumentSchema: z.ZodType<FunctionArgument> = z
  .object({
    alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    constant: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    function_arg_expression: z
      .lazy(() => unmarshalFunctionArgExpressionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.alias, d.constant, d.function_arg_expression].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'FunctionArgument.Arg: multiple oneof members set'}
  )
  .transform(d => ({
    arg:
      d.alias !== undefined
        ? {$case: 'alias' as const, alias: d.alias}
        : d.constant !== undefined
          ? {$case: 'constant' as const, constant: d.constant}
          : d.function_arg_expression !== undefined
            ? {
                $case: 'functionArgExpression' as const,
                functionArgExpression: d.function_arg_expression,
              }
            : undefined,
  }));

export const unmarshalGetPolicyRequestSchema: z.ZodType<GetPolicyRequest> = z
  .object({
    on_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_fullname: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    onSecurableType: d.on_securable_type,
    onSecurableFullname: d.on_securable_fullname,
    name: d.name,
  }));

export const unmarshalGovernedTagReferenceSchema: z.ZodType<GovernedTagReference> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
      tagValue: d.tag_value,
    }));

export const unmarshalGrantOptionsSchema: z.ZodType<GrantOptions> = z
  .object({
    privileges: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const unmarshalListPoliciesRequestSchema: z.ZodType<ListPoliciesRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_inherited: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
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
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      includeInherited: d.include_inherited,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListPoliciesResponseSchema: z.ZodType<ListPoliciesResponse> =
  z
    .object({
      policies: z
        .array(z.lazy(() => unmarshalPolicyInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policies: d.policies,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMatchColumnSchema: z.ZodType<MatchColumn> = z
  .object({
    condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    condition: d.condition,
    alias: d.alias,
  }));

export const unmarshalPolicyInfoSchema: z.ZodType<PolicyInfo> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_fullname: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    to_principals: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    except_principals: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    for_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    when_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    row_filter: z
      .lazy(() => unmarshalRowFilterOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    column_mask: z
      .lazy(() => unmarshalColumnMaskOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    deny: z
      .lazy(() => unmarshalDenyOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    grant: z
      .lazy(() => unmarshalGrantOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    service: z
      .lazy(() => unmarshalServiceOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    match_columns: z
      .array(z.lazy(() => unmarshalMatchColumnSchema))
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    governed_tags: z
      .array(z.lazy(() => unmarshalGovernedTagReferenceSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.row_filter, d.column_mask, d.deny, d.grant, d.service].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'PolicyInfo.Options: multiple oneof members set'}
  )
  .transform(d => ({
    id: d.id,
    onSecurableType: d.on_securable_type,
    onSecurableFullname: d.on_securable_fullname,
    name: d.name,
    comment: d.comment,
    toPrincipals: d.to_principals,
    exceptPrincipals: d.except_principals,
    forSecurableType: d.for_securable_type,
    whenCondition: d.when_condition,
    policyType: d.policy_type,
    options:
      d.row_filter !== undefined
        ? {$case: 'rowFilter' as const, rowFilter: d.row_filter}
        : d.column_mask !== undefined
          ? {$case: 'columnMask' as const, columnMask: d.column_mask}
          : d.deny !== undefined
            ? {$case: 'deny' as const, deny: d.deny}
            : d.grant !== undefined
              ? {$case: 'grant' as const, grant: d.grant}
              : d.service !== undefined
                ? {$case: 'service' as const, service: d.service}
                : undefined,
    matchColumns: d.match_columns,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    governedTags: d.governed_tags,
  }));

export const unmarshalRowFilterOptionsSchema: z.ZodType<RowFilterOptions> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using: z
      .array(z.lazy(() => unmarshalFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    using: d.using,
  }));

export const unmarshalServiceOptionsSchema: z.ZodType<ServiceOptions> = z
  .object({
    builtin: z
      .lazy(() => unmarshalServiceOptions_BuiltinSchema)
      .nullish()
      .transform(v => v ?? undefined),
    custom: z
      .lazy(() => unmarshalServiceOptions_CustomSchema)
      .nullish()
      .transform(v => v ?? undefined),
    external: z
      .lazy(() => unmarshalServiceOptions_ExternalSchema)
      .nullish()
      .transform(v => v ?? undefined),
    rank: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    phases: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    conversation_window: z
      .lazy(() => unmarshalServiceOptions_ConversationWindowSchema)
      .nullish()
      .transform(v => v ?? undefined),
    stream_mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.builtin, d.custom, d.external].filter(v => v !== undefined).length <=
      1,
    {message: 'ServiceOptions.Policy: multiple oneof members set'}
  )
  .transform(d => ({
    policy:
      d.builtin !== undefined
        ? {$case: 'builtin' as const, builtin: d.builtin}
        : d.custom !== undefined
          ? {$case: 'custom' as const, custom: d.custom}
          : d.external !== undefined
            ? {$case: 'external' as const, external: d.external}
            : undefined,
    rank: d.rank,
    phases: d.phases,
    mode: d.mode,
    conversationWindow: d.conversation_window,
    streamMode: d.stream_mode,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_BuiltinSchema: z.ZodType<ServiceOptions_Builtin> =
  z
    .object({
      llm_judge: z
        .lazy(() => unmarshalServiceOptions_Builtin_LlmJudgeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sensitive_data: z
        .lazy(() => unmarshalServiceOptions_Builtin_SensitiveDataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.llm_judge, d.sensitive_data].filter(v => v !== undefined).length <=
        1,
      {message: 'ServiceOptions_Builtin.Options: multiple oneof members set'}
    )
    .transform(d => ({
      options:
        d.llm_judge !== undefined
          ? {$case: 'llmJudge' as const, llmJudge: d.llm_judge}
          : d.sensitive_data !== undefined
            ? {$case: 'sensitiveData' as const, sensitiveData: d.sensitive_data}
            : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Builtin_LlmJudgeSchema: z.ZodType<ServiceOptions_Builtin_LlmJudge> =
  z
    .object({
      guardrail: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      model_service_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      guardrail: d.guardrail,
      modelServiceName: d.model_service_name,
      isDeleted: d.is_deleted,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Builtin_SensitiveDataSchema: z.ZodType<ServiceOptions_Builtin_SensitiveData> =
  z
    .object({
      classifiers: z
        .array(
          z.lazy(
            () => unmarshalServiceOptions_Builtin_SensitiveData_ClassifierSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      action: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      classifiers: d.classifiers,
      action: d.action,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Builtin_SensitiveData_ClassifierSchema: z.ZodType<ServiceOptions_Builtin_SensitiveData_Classifier> =
  z
    .object({
      classifier_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      classifierName: d.classifier_name,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_ConversationWindowSchema: z.ZodType<ServiceOptions_ConversationWindow> =
  z
    .object({
      max_turns: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      maxTurns: d.max_turns,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_CustomSchema: z.ZodType<ServiceOptions_Custom> =
  z
    .object({
      llm_judge: z
        .lazy(() => unmarshalServiceOptions_Custom_LlmJudgeSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sql_function: z
        .lazy(() => unmarshalServiceOptions_Custom_SqlFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      python_function: z
        .lazy(() => unmarshalServiceOptions_Custom_PythonFunctionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.llm_judge, d.sql_function, d.python_function].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'ServiceOptions_Custom.Handler: multiple oneof members set'}
    )
    .transform(d => ({
      handler:
        d.llm_judge !== undefined
          ? {$case: 'llmJudge' as const, llmJudge: d.llm_judge}
          : d.sql_function !== undefined
            ? {$case: 'sqlFunction' as const, sqlFunction: d.sql_function}
            : d.python_function !== undefined
              ? {
                  $case: 'pythonFunction' as const,
                  pythonFunction: d.python_function,
                }
              : undefined,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Custom_LlmJudgeSchema: z.ZodType<ServiceOptions_Custom_LlmJudge> =
  z
    .object({
      model_service_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      prompt: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      action: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelServiceName: d.model_service_name,
      prompt: d.prompt,
      action: d.action,
      isDeleted: d.is_deleted,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Custom_PythonFunctionSchema: z.ZodType<ServiceOptions_Custom_PythonFunction> =
  z
    .object({
      function_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      config: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      functionName: d.function_name,
      isDeleted: d.is_deleted,
      config: d.config,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_Custom_SqlFunctionSchema: z.ZodType<ServiceOptions_Custom_SqlFunction> =
  z
    .object({
      function_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      functionName: d.function_name,
      isDeleted: d.is_deleted,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalServiceOptions_ExternalSchema: z.ZodType<ServiceOptions_External> =
  z
    .object({
      connection_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy_config: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      timeout: z
        .string()
        .transform(s =>
          Temporal.Duration.from(
            s.startsWith('-')
              ? '-PT' + s.slice(1).toUpperCase()
              : 'PT' + s.toUpperCase()
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      is_deleted: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      connectionName: d.connection_name,
      policyConfig: d.policy_config,
      path: d.path,
      timeout: d.timeout,
      isDeleted: d.is_deleted,
    }));

export const unmarshalTagIntrospectionExpressionSchema: z.ZodType<TagIntrospectionExpression> =
  z
    .object({
      tag_value: z
        .lazy(() => unmarshalTagValueExtractionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      column_tag_value: z
        .lazy(() => unmarshalColumnTagValueExtractionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.tag_value, d.column_tag_value].filter(v => v !== undefined).length <=
        1,
      {message: 'TagIntrospectionExpression.Expr: multiple oneof members set'}
    )
    .transform(d => ({
      expr:
        d.tag_value !== undefined
          ? {$case: 'tagValue' as const, tagValue: d.tag_value}
          : d.column_tag_value !== undefined
            ? {
                $case: 'columnTagValue' as const,
                columnTagValue: d.column_tag_value,
              }
            : undefined,
    }));

export const unmarshalTagValueExtractionSchema: z.ZodType<TagValueExtraction> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
    }));

export const unmarshalUpdatePolicyRequestSchema: z.ZodType<UpdatePolicyRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy_info: z
        .lazy(() => unmarshalPolicyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<PolicyInfo>(s, policyInfoFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      name: d.name,
      policyInfo: d.policy_info,
      updateMask: d.update_mask,
    }));

export const marshalColumnMaskOptionsSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    onColumn: z.string().optional(),
    using: z.array(z.lazy(() => marshalFunctionArgumentSchema)).optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    on_column: d.onColumn,
    using: d.using,
  }));

export const marshalColumnTagValueExtractionSchema: z.ZodType = z
  .object({
    columnAlias: z.string().optional(),
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    column_alias: d.columnAlias,
    tag_key: d.tagKey,
  }));

export const marshalCreatePolicyRequestSchema: z.ZodType = z
  .object({
    policyInfo: z.lazy(() => marshalPolicyInfoSchema).optional(),
  })
  .transform(d => ({
    policy_info: d.policyInfo,
  }));

export const marshalDeletePolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
  }));

export const marshalDeletePolicyResponseSchema: z.ZodType = z.object({});

export const marshalDenyOptionsSchema: z.ZodType = z
  .object({
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const marshalFunctionArgExpressionSchema: z.ZodType = z
  .object({
    expr: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('tagIntrospection'),
          tagIntrospection: z.lazy(
            () => marshalTagIntrospectionExpressionSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.expr?.$case === 'tagIntrospection' && {
      tag_introspection: d.expr.tagIntrospection,
    }),
  }));

export const marshalFunctionArgumentSchema: z.ZodType = z
  .object({
    arg: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('alias'), alias: z.string()}),
        z.object({$case: z.literal('constant'), constant: z.string()}),
        z.object({
          $case: z.literal('functionArgExpression'),
          functionArgExpression: z.lazy(
            () => marshalFunctionArgExpressionSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.arg?.$case === 'alias' && {alias: d.arg.alias}),
    ...(d.arg?.$case === 'constant' && {constant: d.arg.constant}),
    ...(d.arg?.$case === 'functionArgExpression' && {
      function_arg_expression: d.arg.functionArgExpression,
    }),
  }));

export const marshalGetPolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
  }));

export const marshalGovernedTagReferenceSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
    tagValue: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
    tag_value: d.tagValue,
  }));

export const marshalGrantOptionsSchema: z.ZodType = z
  .object({
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const marshalListPoliciesRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    includeInherited: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    include_inherited: d.includeInherited,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListPoliciesResponseSchema: z.ZodType = z
  .object({
    policies: z.array(z.lazy(() => marshalPolicyInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    policies: d.policies,
    next_page_token: d.nextPageToken,
  }));

export const marshalMatchColumnSchema: z.ZodType = z
  .object({
    condition: z.string().optional(),
    alias: z.string().optional(),
  })
  .transform(d => ({
    condition: d.condition,
    alias: d.alias,
  }));

export const marshalPolicyInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
    comment: z.string().optional(),
    toPrincipals: z.array(z.string()).optional(),
    exceptPrincipals: z.array(z.string()).optional(),
    forSecurableType: z.string().optional(),
    whenCondition: z.string().optional(),
    policyType: z.string().optional(),
    options: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('rowFilter'),
          rowFilter: z.lazy(() => marshalRowFilterOptionsSchema),
        }),
        z.object({
          $case: z.literal('columnMask'),
          columnMask: z.lazy(() => marshalColumnMaskOptionsSchema),
        }),
        z.object({
          $case: z.literal('deny'),
          deny: z.lazy(() => marshalDenyOptionsSchema),
        }),
        z.object({
          $case: z.literal('grant'),
          grant: z.lazy(() => marshalGrantOptionsSchema),
        }),
        z.object({
          $case: z.literal('service'),
          service: z.lazy(() => marshalServiceOptionsSchema),
        }),
      ])
      .optional(),
    matchColumns: z.array(z.lazy(() => marshalMatchColumnSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    governedTags: z
      .array(z.lazy(() => marshalGovernedTagReferenceSchema))
      .optional(),
  })
  .transform(d => ({
    id: d.id,
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
    comment: d.comment,
    to_principals: d.toPrincipals,
    except_principals: d.exceptPrincipals,
    for_securable_type: d.forSecurableType,
    when_condition: d.whenCondition,
    policy_type: d.policyType,
    ...(d.options?.$case === 'rowFilter' && {row_filter: d.options.rowFilter}),
    ...(d.options?.$case === 'columnMask' && {
      column_mask: d.options.columnMask,
    }),
    ...(d.options?.$case === 'deny' && {deny: d.options.deny}),
    ...(d.options?.$case === 'grant' && {grant: d.options.grant}),
    ...(d.options?.$case === 'service' && {service: d.options.service}),
    match_columns: d.matchColumns,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    governed_tags: d.governedTags,
  }));

export const marshalRowFilterOptionsSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    using: z.array(z.lazy(() => marshalFunctionArgumentSchema)).optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    using: d.using,
  }));

export const marshalServiceOptionsSchema: z.ZodType = z
  .object({
    policy: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('builtin'),
          builtin: z.lazy(() => marshalServiceOptions_BuiltinSchema),
        }),
        z.object({
          $case: z.literal('custom'),
          custom: z.lazy(() => marshalServiceOptions_CustomSchema),
        }),
        z.object({
          $case: z.literal('external'),
          external: z.lazy(() => marshalServiceOptions_ExternalSchema),
        }),
      ])
      .optional(),
    rank: z.number().int().optional(),
    phases: z.array(z.string()).optional(),
    mode: z.string().optional(),
    conversationWindow: z
      .lazy(() => marshalServiceOptions_ConversationWindowSchema)
      .optional(),
    streamMode: z.string().optional(),
  })
  .transform(d => ({
    ...(d.policy?.$case === 'builtin' && {builtin: d.policy.builtin}),
    ...(d.policy?.$case === 'custom' && {custom: d.policy.custom}),
    ...(d.policy?.$case === 'external' && {external: d.policy.external}),
    rank: d.rank,
    phases: d.phases,
    mode: d.mode,
    conversation_window: d.conversationWindow,
    stream_mode: d.streamMode,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_BuiltinSchema: z.ZodType = z
  .object({
    options: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('llmJudge'),
          llmJudge: z.lazy(() => marshalServiceOptions_Builtin_LlmJudgeSchema),
        }),
        z.object({
          $case: z.literal('sensitiveData'),
          sensitiveData: z.lazy(
            () => marshalServiceOptions_Builtin_SensitiveDataSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.options?.$case === 'llmJudge' && {llm_judge: d.options.llmJudge}),
    ...(d.options?.$case === 'sensitiveData' && {
      sensitive_data: d.options.sensitiveData,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Builtin_LlmJudgeSchema: z.ZodType = z
  .object({
    guardrail: z.string().optional(),
    modelServiceName: z.string().optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    guardrail: d.guardrail,
    model_service_name: d.modelServiceName,
    is_deleted: d.isDeleted,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Builtin_SensitiveDataSchema: z.ZodType = z
  .object({
    classifiers: z
      .array(
        z.lazy(
          () => marshalServiceOptions_Builtin_SensitiveData_ClassifierSchema
        )
      )
      .optional(),
    action: z.string().optional(),
  })
  .transform(d => ({
    classifiers: d.classifiers,
    action: d.action,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Builtin_SensitiveData_ClassifierSchema: z.ZodType =
  z
    .object({
      classifierName: z.string().optional(),
    })
    .transform(d => ({
      classifier_name: d.classifierName,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_ConversationWindowSchema: z.ZodType = z
  .object({
    maxTurns: z.number().int().optional(),
  })
  .transform(d => ({
    max_turns: d.maxTurns,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_CustomSchema: z.ZodType = z
  .object({
    handler: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('llmJudge'),
          llmJudge: z.lazy(() => marshalServiceOptions_Custom_LlmJudgeSchema),
        }),
        z.object({
          $case: z.literal('sqlFunction'),
          sqlFunction: z.lazy(
            () => marshalServiceOptions_Custom_SqlFunctionSchema
          ),
        }),
        z.object({
          $case: z.literal('pythonFunction'),
          pythonFunction: z.lazy(
            () => marshalServiceOptions_Custom_PythonFunctionSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.handler?.$case === 'llmJudge' && {llm_judge: d.handler.llmJudge}),
    ...(d.handler?.$case === 'sqlFunction' && {
      sql_function: d.handler.sqlFunction,
    }),
    ...(d.handler?.$case === 'pythonFunction' && {
      python_function: d.handler.pythonFunction,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Custom_LlmJudgeSchema: z.ZodType = z
  .object({
    modelServiceName: z.string().optional(),
    prompt: z.string().optional(),
    action: z.string().optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    model_service_name: d.modelServiceName,
    prompt: d.prompt,
    action: d.action,
    is_deleted: d.isDeleted,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Custom_PythonFunctionSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    isDeleted: z.boolean().optional(),
    config: z.record(z.string(), z.string()).optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    is_deleted: d.isDeleted,
    config: d.config,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_Custom_SqlFunctionSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    is_deleted: d.isDeleted,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalServiceOptions_ExternalSchema: z.ZodType = z
  .object({
    connectionName: z.string().optional(),
    policyConfig: z.string().optional(),
    path: z.string().optional(),
    timeout: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    isDeleted: z.boolean().optional(),
  })
  .transform(d => ({
    connection_name: d.connectionName,
    policy_config: d.policyConfig,
    path: d.path,
    timeout: d.timeout,
    is_deleted: d.isDeleted,
  }));

export const marshalTagIntrospectionExpressionSchema: z.ZodType = z
  .object({
    expr: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('tagValue'),
          tagValue: z.lazy(() => marshalTagValueExtractionSchema),
        }),
        z.object({
          $case: z.literal('columnTagValue'),
          columnTagValue: z.lazy(() => marshalColumnTagValueExtractionSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.expr?.$case === 'tagValue' && {tag_value: d.expr.tagValue}),
    ...(d.expr?.$case === 'columnTagValue' && {
      column_tag_value: d.expr.columnTagValue,
    }),
  }));

export const marshalTagValueExtractionSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
  }));

export const marshalUpdatePolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
    policyInfo: z.lazy(() => marshalPolicyInfoSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
    policy_info: d.policyInfo,
    update_mask: d.updateMask,
  }));

const columnMaskOptionsFieldMaskSchema: FieldMaskSchema = {
  functionName: {wire: 'function_name'},
  onColumn: {wire: 'on_column'},
  using: {wire: 'using'},
};

const denyOptionsFieldMaskSchema: FieldMaskSchema = {
  privileges: {wire: 'privileges'},
};

const grantOptionsFieldMaskSchema: FieldMaskSchema = {
  privileges: {wire: 'privileges'},
};

const policyInfoFieldMaskSchema: FieldMaskSchema = {
  columnMask: {
    wire: 'column_mask',
    children: () => columnMaskOptionsFieldMaskSchema,
  },
  comment: {wire: 'comment'},
  createdAt: {wire: 'created_at'},
  createdBy: {wire: 'created_by'},
  deny: {wire: 'deny', children: () => denyOptionsFieldMaskSchema},
  exceptPrincipals: {wire: 'except_principals'},
  forSecurableType: {wire: 'for_securable_type'},
  governedTags: {wire: 'governed_tags'},
  grant: {wire: 'grant', children: () => grantOptionsFieldMaskSchema},
  id: {wire: 'id'},
  matchColumns: {wire: 'match_columns'},
  name: {wire: 'name'},
  onSecurableFullname: {wire: 'on_securable_fullname'},
  onSecurableType: {wire: 'on_securable_type'},
  policyType: {wire: 'policy_type'},
  rowFilter: {
    wire: 'row_filter',
    children: () => rowFilterOptionsFieldMaskSchema,
  },
  service: {wire: 'service', children: () => serviceOptionsFieldMaskSchema},
  toPrincipals: {wire: 'to_principals'},
  updatedAt: {wire: 'updated_at'},
  updatedBy: {wire: 'updated_by'},
  whenCondition: {wire: 'when_condition'},
};

export function policyInfoFieldMask(...paths: string[]): FieldMask<PolicyInfo> {
  return FieldMask.build<PolicyInfo>(paths, policyInfoFieldMaskSchema);
}

const rowFilterOptionsFieldMaskSchema: FieldMaskSchema = {
  functionName: {wire: 'function_name'},
  using: {wire: 'using'},
};

const serviceOptionsFieldMaskSchema: FieldMaskSchema = {
  builtin: {
    wire: 'builtin',
    children: () => serviceOptions_BuiltinFieldMaskSchema,
  },
  conversationWindow: {
    wire: 'conversation_window',
    children: () => serviceOptions_ConversationWindowFieldMaskSchema,
  },
  custom: {
    wire: 'custom',
    children: () => serviceOptions_CustomFieldMaskSchema,
  },
  external: {
    wire: 'external',
    children: () => serviceOptions_ExternalFieldMaskSchema,
  },
  mode: {wire: 'mode'},
  phases: {wire: 'phases'},
  rank: {wire: 'rank'},
  streamMode: {wire: 'stream_mode'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_BuiltinFieldMaskSchema: FieldMaskSchema = {
  llmJudge: {
    wire: 'llm_judge',
    children: () => serviceOptions_Builtin_LlmJudgeFieldMaskSchema,
  },
  sensitiveData: {
    wire: 'sensitive_data',
    children: () => serviceOptions_Builtin_SensitiveDataFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_Builtin_LlmJudgeFieldMaskSchema: FieldMaskSchema = {
  guardrail: {wire: 'guardrail'},
  isDeleted: {wire: 'is_deleted'},
  modelServiceName: {wire: 'model_service_name'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_Builtin_SensitiveDataFieldMaskSchema: FieldMaskSchema = {
  action: {wire: 'action'},
  classifiers: {wire: 'classifiers'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_ConversationWindowFieldMaskSchema: FieldMaskSchema = {
  maxTurns: {wire: 'max_turns'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_CustomFieldMaskSchema: FieldMaskSchema = {
  llmJudge: {
    wire: 'llm_judge',
    children: () => serviceOptions_Custom_LlmJudgeFieldMaskSchema,
  },
  pythonFunction: {
    wire: 'python_function',
    children: () => serviceOptions_Custom_PythonFunctionFieldMaskSchema,
  },
  sqlFunction: {
    wire: 'sql_function',
    children: () => serviceOptions_Custom_SqlFunctionFieldMaskSchema,
  },
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_Custom_LlmJudgeFieldMaskSchema: FieldMaskSchema = {
  action: {wire: 'action'},
  isDeleted: {wire: 'is_deleted'},
  modelServiceName: {wire: 'model_service_name'},
  prompt: {wire: 'prompt'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_Custom_PythonFunctionFieldMaskSchema: FieldMaskSchema = {
  config: {wire: 'config'},
  functionName: {wire: 'function_name'},
  isDeleted: {wire: 'is_deleted'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_Custom_SqlFunctionFieldMaskSchema: FieldMaskSchema = {
  functionName: {wire: 'function_name'},
  isDeleted: {wire: 'is_deleted'},
};

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
const serviceOptions_ExternalFieldMaskSchema: FieldMaskSchema = {
  connectionName: {wire: 'connection_name'},
  isDeleted: {wire: 'is_deleted'},
  path: {wire: 'path'},
  policyConfig: {wire: 'policy_config'},
  timeout: {wire: 'timeout'},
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

// Returns a duration's total nanoseconds. A day counts as 24 hours, as in Temporal without
// a reference date. Throws a RangeError on years, months, or weeks, and on more seconds
// than a ProtoJSON duration holds.
export function checkDuration(d: Temporal.Duration): bigint {
  if (d.years !== 0 || d.months !== 0 || d.weeks !== 0) {
    throw new RangeError(
      `Duration ${d.toString()} has years, months, or weeks, which a JSON duration cannot hold`
    );
  }
  const nanos =
    (((BigInt(d.days) * 24n + BigInt(d.hours)) * 60n + BigInt(d.minutes)) *
      60n +
      BigInt(d.seconds)) *
      1_000_000_000n +
    BigInt(d.milliseconds) * 1_000_000n +
    BigInt(d.microseconds) * 1_000n +
    BigInt(d.nanoseconds);
  if ((nanos < 0n ? -nanos : nanos) / 1_000_000_000n > 315_576_000_000n) {
    throw new RangeError(
      `Duration ${d.toString()} is longer than the 315576000000 seconds of a JSON duration`
    );
  }
  return nanos;
}

// Writes a duration as ProtoJSON does: its total seconds, with 0, 3, 6, or 9 fractional
// digits.
function durationToWire(d: Temporal.Duration): string {
  const nanos = checkDuration(d);
  const abs = nanos < 0n ? -nanos : nanos;
  const seconds = abs / 1_000_000_000n;
  const fraction = (abs % 1_000_000_000n).toString().padStart(9, '0');
  let text = seconds.toString();
  if (fraction !== '000000000') {
    text +=
      '.' +
      fraction.slice(
        0,
        fraction.endsWith('000000') ? 3 : fraction.endsWith('000') ? 6 : 9
      );
  }
  return (nanos < 0n ? '-' : '') + text + 's';
}

/** Converts ColumnMaskOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnMaskOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnMaskOptions): string =>
    jsonBigint.stringify(marshalColumnMaskOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnMaskOptions =>
    unmarshalColumnMaskOptionsSchema.parse(parseJson(json)),
};

/** Converts ColumnTagValueExtraction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnTagValueExtraction = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnTagValueExtraction): string =>
    jsonBigint.stringify(marshalColumnTagValueExtractionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnTagValueExtraction =>
    unmarshalColumnTagValueExtractionSchema.parse(parseJson(json)),
};

/** Converts CreatePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePolicyRequest): string =>
    jsonBigint.stringify(marshalCreatePolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePolicyRequest =>
    unmarshalCreatePolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePolicyRequest): string =>
    jsonBigint.stringify(marshalDeletePolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePolicyRequest =>
    unmarshalDeletePolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeletePolicyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePolicyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePolicyResponse): string =>
    jsonBigint.stringify(marshalDeletePolicyResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePolicyResponse =>
    unmarshalDeletePolicyResponseSchema.parse(parseJson(json)),
};

/** Converts DenyOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DenyOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: DenyOptions): string =>
    jsonBigint.stringify(marshalDenyOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DenyOptions =>
    unmarshalDenyOptionsSchema.parse(parseJson(json)),
};

/** Converts FunctionArgExpression messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionArgExpression = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionArgExpression): string =>
    jsonBigint.stringify(marshalFunctionArgExpressionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionArgExpression =>
    unmarshalFunctionArgExpressionSchema.parse(parseJson(json)),
};

/** Converts FunctionArgument messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionArgument = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionArgument): string =>
    jsonBigint.stringify(marshalFunctionArgumentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FunctionArgument =>
    unmarshalFunctionArgumentSchema.parse(parseJson(json)),
};

/** Converts GetPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPolicyRequest): string =>
    jsonBigint.stringify(marshalGetPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPolicyRequest =>
    unmarshalGetPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts GovernedTagReference messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GovernedTagReference = {
  /** Returns the JSON of the message. */
  toJson: (message: GovernedTagReference): string =>
    jsonBigint.stringify(marshalGovernedTagReferenceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GovernedTagReference =>
    unmarshalGovernedTagReferenceSchema.parse(parseJson(json)),
};

/** Converts GrantOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantOptions): string =>
    jsonBigint.stringify(marshalGrantOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GrantOptions =>
    unmarshalGrantOptionsSchema.parse(parseJson(json)),
};

/** Converts ListPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPoliciesRequest): string =>
    jsonBigint.stringify(marshalListPoliciesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPoliciesRequest =>
    unmarshalListPoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListPoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPoliciesResponse): string =>
    jsonBigint.stringify(marshalListPoliciesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPoliciesResponse =>
    unmarshalListPoliciesResponseSchema.parse(parseJson(json)),
};

/** Converts MatchColumn messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MatchColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: MatchColumn): string =>
    jsonBigint.stringify(marshalMatchColumnSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MatchColumn =>
    unmarshalMatchColumnSchema.parse(parseJson(json)),
};

/** Converts PolicyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PolicyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PolicyInfo): string =>
    jsonBigint.stringify(marshalPolicyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PolicyInfo =>
    unmarshalPolicyInfoSchema.parse(parseJson(json)),
};

/** Converts RowFilterOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RowFilterOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: RowFilterOptions): string =>
    jsonBigint.stringify(marshalRowFilterOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RowFilterOptions =>
    unmarshalRowFilterOptionsSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions): string =>
    jsonBigint.stringify(marshalServiceOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions =>
    unmarshalServiceOptionsSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Builtin messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Builtin = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Builtin): string =>
    jsonBigint.stringify(marshalServiceOptions_BuiltinSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Builtin =>
    unmarshalServiceOptions_BuiltinSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Builtin_LlmJudge messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Builtin_LlmJudge = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Builtin_LlmJudge): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Builtin_LlmJudgeSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Builtin_LlmJudge =>
    unmarshalServiceOptions_Builtin_LlmJudgeSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Builtin_SensitiveData messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Builtin_SensitiveData = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Builtin_SensitiveData): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Builtin_SensitiveDataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Builtin_SensitiveData =>
    unmarshalServiceOptions_Builtin_SensitiveDataSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Builtin_SensitiveData_Classifier messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Builtin_SensitiveData_Classifier = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Builtin_SensitiveData_Classifier): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Builtin_SensitiveData_ClassifierSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Builtin_SensitiveData_Classifier =>
    unmarshalServiceOptions_Builtin_SensitiveData_ClassifierSchema.parse(
      parseJson(json)
    ),
};

/** Converts ServiceOptions_ConversationWindow messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_ConversationWindow = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_ConversationWindow): string =>
    jsonBigint.stringify(
      marshalServiceOptions_ConversationWindowSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_ConversationWindow =>
    unmarshalServiceOptions_ConversationWindowSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Custom messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Custom = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Custom): string =>
    jsonBigint.stringify(marshalServiceOptions_CustomSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Custom =>
    unmarshalServiceOptions_CustomSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Custom_LlmJudge messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Custom_LlmJudge = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Custom_LlmJudge): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Custom_LlmJudgeSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Custom_LlmJudge =>
    unmarshalServiceOptions_Custom_LlmJudgeSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Custom_PythonFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Custom_PythonFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Custom_PythonFunction): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Custom_PythonFunctionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Custom_PythonFunction =>
    unmarshalServiceOptions_Custom_PythonFunctionSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_Custom_SqlFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_Custom_SqlFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_Custom_SqlFunction): string =>
    jsonBigint.stringify(
      marshalServiceOptions_Custom_SqlFunctionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_Custom_SqlFunction =>
    unmarshalServiceOptions_Custom_SqlFunctionSchema.parse(parseJson(json)),
};

/** Converts ServiceOptions_External messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServiceOptions_External = {
  /** Returns the JSON of the message. */
  toJson: (message: ServiceOptions_External): string =>
    jsonBigint.stringify(marshalServiceOptions_ExternalSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServiceOptions_External =>
    unmarshalServiceOptions_ExternalSchema.parse(parseJson(json)),
};

/** Converts TagIntrospectionExpression messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagIntrospectionExpression = {
  /** Returns the JSON of the message. */
  toJson: (message: TagIntrospectionExpression): string =>
    jsonBigint.stringify(
      marshalTagIntrospectionExpressionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagIntrospectionExpression =>
    unmarshalTagIntrospectionExpressionSchema.parse(parseJson(json)),
};

/** Converts TagValueExtraction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagValueExtraction = {
  /** Returns the JSON of the message. */
  toJson: (message: TagValueExtraction): string =>
    jsonBigint.stringify(marshalTagValueExtractionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TagValueExtraction =>
    unmarshalTagValueExtractionSchema.parse(parseJson(json)),
};

/** Converts UpdatePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePolicyRequest): string =>
    jsonBigint.stringify(marshalUpdatePolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePolicyRequest =>
    unmarshalUpdatePolicyRequestSchema.parse(parseJson(json)),
};
