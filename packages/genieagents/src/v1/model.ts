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

/** The format of a benchmark answer. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieAgentBenchmarkAnswerFormat = {
  /** The format is not specified. */
  GENIE_AGENT_BENCHMARK_ANSWER_FORMAT_UNSPECIFIED:
    'GENIE_AGENT_BENCHMARK_ANSWER_FORMAT_UNSPECIFIED',
  /** The answer is a SQL query. */
  GENIE_AGENT_BENCHMARK_ANSWER_FORMAT_SQL:
    'GENIE_AGENT_BENCHMARK_ANSWER_FORMAT_SQL',
} as const;
export type GenieAgentBenchmarkAnswerFormat =
  | (typeof GenieAgentBenchmarkAnswerFormat)[keyof typeof GenieAgentBenchmarkAnswerFormat]
  | (string & {});

/** How the rows of the two sides of a join relate. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieAgentJoinRelationshipType = {
  /** The relationship is not specified. */
  GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_UNSPECIFIED:
    'GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_UNSPECIFIED',
  /** Each row of `left` matches at most one row of `right`. */
  GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_MANY_TO_ONE:
    'GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_MANY_TO_ONE',
  /** Each row of `right` matches at most one row of `left`. */
  GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_ONE_TO_MANY:
    'GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_ONE_TO_MANY',
  /** Each row of either side matches at most one row of the other. */
  GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_ONE_TO_ONE:
    'GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_ONE_TO_ONE',
  /** Rows of either side may match many rows of the other. */
  GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_MANY_TO_MANY:
    'GENIE_AGENT_JOIN_RELATIONSHIP_TYPE_MANY_TO_MANY',
} as const;
export type GenieAgentJoinRelationshipType =
  | (typeof GenieAgentJoinRelationshipType)[keyof typeof GenieAgentJoinRelationshipType]
  | (string & {});

/** The fields returned for each Genie Agent in a list response. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GenieAgentView = {
  /** Unset. Treated as `GENIE_AGENT_VIEW_BASIC`. */
  GENIE_AGENT_VIEW_UNSPECIFIED: 'GENIE_AGENT_VIEW_UNSPECIFIED',
  /** `name`, `display_name`, `description`, `warehouse_id`, `create_time`, and `update_time`. */
  GENIE_AGENT_VIEW_BASIC: 'GENIE_AGENT_VIEW_BASIC',
  /**
   * The complete Genie Agent: the `GENIE_AGENT_VIEW_BASIC` fields plus `definition`,
   * `parent_path`, `effective_parent_path`, and `etag`.
   */
  GENIE_AGENT_VIEW_FULL: 'GENIE_AGENT_VIEW_FULL',
} as const;
export type GenieAgentView =
  | (typeof GenieAgentView)[keyof typeof GenieAgentView]
  | (string & {});

/** Request to create a Genie Agent. */
export interface CreateGenieAgentRequest {
  /** The Genie Agent to create. */
  genieAgent?: GenieAgent | undefined;
  /**
   * The ID for the new Genie Agent: 32 lowercase hexadecimal characters (a UUID without dashes), not
   * all zeros. Assigned by the server if omitted. Fails with ALREADY_EXISTS if the ID is in use in
   * the workspace, including by a Genie Agent in the trash, or PERMISSION_DENIED if the ID belongs
   * to a Genie Agent the caller can't view.
   */
  genieAgentId?: string | undefined;
}

/** Request to delete (move to trash) a Genie Agent by its resource name. */
export interface DeleteGenieAgentRequest {
  /** The resource name of the Genie Agent to delete, in the form `agents/{genie_agent_id}`. */
  name?: string | undefined;
  /** Etag from a previous read. On mismatch the delete fails with ABORTED and nothing is deleted. */
  etag?: string | undefined;
}

/** A Genie Agent resource. */
export interface GenieAgent {
  /** The resource name of the Genie Agent, in the form `agents/{genie_agent_id}`. Ignored on create. */
  name?: string | undefined;
  /**
   * Display name of the Genie Agent. Must be unique within its folder (`effective_parent_path`): a
   * create, rename, or move that would collide with an existing Genie Agent's name in the target
   * folder is rejected with ALREADY_EXISTS.
   *
   * The maximum length is 63 characters. Requests with a longer value are rejected with
   * INVALID_PARAMETER_VALUE.
   */
  displayName?: string | undefined;
  /**
   * Description of the Genie Agent.
   *
   * The maximum length is 4,096 characters. Requests with a longer value are rejected with
   * INVALID_PARAMETER_VALUE.
   */
  description?: string | undefined;
  /**
   * The definition of the Genie Agent: its sample questions, resources, instructions, and
   * benchmarks. Create requires at least one table, volume, MCP connection, or sub-agent in
   * `resources`. Returned on get and on list with `GENIE_AGENT_VIEW_FULL`. Create and update
   * return a submitted definition unchanged. A definition that the service would not store
   * exactly as submitted is rejected with INVALID_PARAMETER_VALUE, for example a column config
   * for a column that doesn't exist, or a column display name when display names are disabled for
   * the workspace.
   */
  definition?: GenieAgentDefinition | undefined;
  /** The ID of the SQL warehouse the Genie Agent uses to run queries. */
  warehouseId?: string | undefined;
  /**
   * The workspace folder to create the Genie Agent in. If omitted, the caller's home folder is
   * used. Returned exactly as submitted; see `effective_parent_path` for the current folder. On
   * update, setting it moves the Genie Agent and clearing it does not. The maximum length is 4,096
   * characters.
   */
  parentPath?: string | undefined;
  /**
   * Weak etag of `definition` only; metadata changes do not affect it. Send it on update or
   * delete to detect concurrent definition changes.
   */
  etag?: string | undefined;
  /** Time when the Genie Agent was created. */
  createTime?: Temporal.Instant | undefined;
  /** Time when the Genie Agent was last modified. */
  updateTime?: Temporal.Instant | undefined;
  /** The workspace folder that contains the Genie Agent. */
  effectiveParentPath?: string | undefined;
}

/** The expected answer to a benchmark question. */
export interface GenieAgentBenchmarkAnswer {
  /** The format of the answer. */
  format?: GenieAgentBenchmarkAnswerFormat | undefined;
  /** The answer. */
  content?: string | undefined;
}

/** A benchmark question with its expected answer. */
export interface GenieAgentBenchmarkQuestion {
  /**
   * Identifier of the question: 32 lowercase hexadecimal characters, unique within the Genie
   * Agent.
   */
  id?: string | undefined;
  /** The question. */
  question?: string | undefined;
  /**
   * The expected answer. At most one answer is supported; omit it when the question has no
   * expected answer.
   */
  answer?: GenieAgentBenchmarkAnswer[] | undefined;
  /** Notes on how to evaluate answers to the question. */
  evaluationNote?: string | undefined;
}

/** Benchmarks for evaluating a Genie Agent. */
export interface GenieAgentBenchmarks {
  /** The benchmark questions, sorted by `id` in descending order. */
  questions?: GenieAgentBenchmarkQuestion[] | undefined;
}

/** Settings for one column of a table or metric view. */
export interface GenieAgentColumnConfig {
  /** The name of the column. Must exist in the table or metric view. */
  column?: string | undefined;
  /** Description of the column, overriding its Unity Catalog comment. */
  description?: string | undefined;
  /** Synonyms for the column name. */
  synonyms?: string[] | undefined;
  /** Whether the column is hidden from the Genie Agent. */
  exclude?: boolean | undefined;
  /** Whether the Genie Agent samples example values from the column to learn its format. */
  enableFormatAssistance?: boolean | undefined;
  /** Whether the Genie Agent indexes the column's values to match them in questions. */
  enableEntityMatching?: boolean | undefined;
  /**
   * Display name of the column in the Genie Agent. Accepted only where column display names are
   * enabled for the workspace.
   */
  displayName?: string | undefined;
}

/**
 * General settings of a Genie Agent. The warehouse, display name, and description are separate
 * fields of the Genie Agent.
 */
export interface GenieAgentConfig {
  /** Sample questions shown to users of the Genie Agent, sorted by `id`. */
  sampleQuestions?: GenieAgentSampleQuestion[] | undefined;
}

/** The definition of a Genie Agent. */
export interface GenieAgentDefinition {
  /** General settings of the Genie Agent. */
  config?: GenieAgentConfig | undefined;
  /** The resources the Genie Agent can use: data, SQL functions, connections, and sub-agents. */
  resources?: GenieAgentResources | undefined;
  /** Instructions and SQL that guide how the Genie Agent answers questions. */
  instructions?: GenieAgentInstructions | undefined;
  /** Benchmarks for evaluating the quality of the Genie Agent's answers. */
  benchmarks?: GenieAgentBenchmarks | undefined;
}

/** An example question paired with the SQL that answers it. */
export interface GenieAgentExampleQuestionSql {
  /** Identifier of the example: 32 lowercase hexadecimal characters, unique within the Genie Agent. */
  id?: string | undefined;
  /** The question. */
  question?: string | undefined;
  /** The SQL that answers the question. */
  sql?: string | undefined;
  /** Parameters used in the SQL, in the order given. */
  parameters?: GenieAgentSqlParameter[] | undefined;
  /** Guidance on when to use this example. */
  usageGuidance?: string | undefined;
}

/** Instructions and SQL that guide how a Genie Agent answers questions. */
export interface GenieAgentInstructions {
  /** The general text instruction. */
  textInstruction?: GenieAgentTextInstruction | undefined;
  /** Example questions paired with the SQL that answers them. */
  exampleQuestionSqls?: GenieAgentExampleQuestionSql[] | undefined;
  /** Predefined joins between tables or metric views. */
  joinSpecs?: GenieAgentJoinSpec[] | undefined;
  /** Reusable SQL filters, expressions, and measures. */
  sqlSnippets?: GenieAgentSqlSnippets | undefined;
}

/** One side of a join. */
export interface GenieAgentJoinSource {
  /** The full three-level name of the table or metric view. */
  identifier?: string | undefined;
  /** The alias the join condition uses for this side. */
  alias?: string | undefined;
}

/** A predefined join between two tables or metric views. */
export interface GenieAgentJoinSpec {
  /** Identifier of the join: 32 lowercase hexadecimal characters, unique within the Genie Agent. */
  id?: string | undefined;
  /** The left side of the join. */
  left?: GenieAgentJoinSource | undefined;
  /** The right side of the join. */
  right?: GenieAgentJoinSource | undefined;
  /** The join condition, for example `orders.customer_id = customers.id`. */
  sql?: string | undefined;
  /** How the rows of the two sides relate. */
  relationshipType?: GenieAgentJoinRelationshipType | undefined;
  /** Description of the join's purpose. */
  comment?: string | undefined;
  /** Guidance on when to use the join. */
  instruction?: string | undefined;
}

/** A Unity Catalog MCP connection the Genie Agent can use. */
export interface GenieAgentMcpConnection {
  /** The name of the Unity Catalog connection, for example `system.ai.google_calendar`. */
  mcpConnection?: string | undefined;
}

/** The resources a Genie Agent can use. */
export interface GenieAgentResources {
  /** Unity Catalog tables, views, and metric views, sorted by `identifier`. */
  tables?: GenieAgentTable[] | undefined;
  /** Unity Catalog volumes, sorted by `path`. */
  volumes?: GenieAgentVolume[] | undefined;
  /** Unity Catalog MCP connections, sorted by `mcp_connection`. */
  mcpConnections?: GenieAgentMcpConnection[] | undefined;
  /** Unity Catalog SQL functions the generated SQL may call, sorted by `id`, then `identifier`. */
  sqlFunctions?: GenieAgentSqlFunction[] | undefined;
}

/** A sample question shown to users of the Genie Agent. */
export interface GenieAgentSampleQuestion {
  /**
   * Identifier of the sample question: 32 lowercase hexadecimal characters, unique within the
   * Genie Agent.
   */
  id?: string | undefined;
  /** The text of the question. */
  question?: string | undefined;
}

/** A reusable non-aggregated SQL expression (dimension). */
export interface GenieAgentSqlExpression {
  /**
   * Identifier of the expression: 32 lowercase hexadecimal characters, unique within the Genie
   * Agent.
   */
  id?: string | undefined;
  /** The alias the Genie Agent uses for the expression in generated SQL. */
  alias?: string | undefined;
  /** The SQL of the expression. */
  sql?: string | undefined;
  /** Display name of the expression. */
  displayName?: string | undefined;
  /** Guidance on when to use the expression. */
  instruction?: string | undefined;
  /** Synonyms for the expression. */
  synonyms?: string[] | undefined;
}

/** A reusable SQL filter. */
export interface GenieAgentSqlFilter {
  /** Identifier of the filter: 32 lowercase hexadecimal characters, unique within the Genie Agent. */
  id?: string | undefined;
  /** The SQL of the filter. */
  sql?: string | undefined;
  /** Display name of the filter. */
  displayName?: string | undefined;
  /** Guidance on when to use the filter. */
  instruction?: string | undefined;
  /** Synonyms for the filter. */
  synonyms?: string[] | undefined;
}

/** A Unity Catalog SQL function the generated SQL may call. */
export interface GenieAgentSqlFunction {
  /** Identifier of the entry: 32 lowercase hexadecimal characters, unique within the Genie Agent. */
  id?: string | undefined;
  /** The full three-level name of the function, for example `catalog.schema.function`. */
  identifier?: string | undefined;
}

/** A reusable aggregated SQL measure. */
export interface GenieAgentSqlMeasure {
  /** Identifier of the measure: 32 lowercase hexadecimal characters, unique within the Genie Agent. */
  id?: string | undefined;
  /** The alias the Genie Agent uses for the measure in generated SQL. */
  alias?: string | undefined;
  /** The SQL of the measure. */
  sql?: string | undefined;
  /** Display name of the measure. */
  displayName?: string | undefined;
  /** Guidance on when to use the measure. */
  instruction?: string | undefined;
  /** Synonyms for the measure. */
  synonyms?: string[] | undefined;
}

/** A parameter of a parameterized SQL example. */
export interface GenieAgentSqlParameter {
  /** The name of the parameter in the SQL. */
  name?: string | undefined;
  /** The parameter's data type, for example `STRING` or `INTEGER`. */
  typeHint?: string | undefined;
  /** Description of the parameter. */
  description?: string | undefined;
  /** The parameter's default value. */
  defaultValue?: GenieAgentSqlParameterDefaultValue | undefined;
}

/** A range of default values for a SQL parameter. */
export interface GenieAgentSqlParameterDefaultRange {
  /** The lower end of the range. */
  min?: string | undefined;
  /** The upper end of the range. */
  max?: string | undefined;
}

/** The default value of a SQL parameter: a list of values or a range. */
export interface GenieAgentSqlParameterDefaultValue {
  /** The default values. A single default is a one-element list. */
  values?: string[] | undefined;
  /** The default range. */
  valueRange?: GenieAgentSqlParameterDefaultRange | undefined;
}

/** Reusable SQL snippets. */
export interface GenieAgentSqlSnippets {
  /** Filters, such as `state = 'CA'`. */
  filters?: GenieAgentSqlFilter[] | undefined;
  /** Non-aggregated expressions (dimensions), such as `price * units`. */
  expressions?: GenieAgentSqlExpression[] | undefined;
  /** Aggregated measures, such as `SUM(price * units)`. */
  measures?: GenieAgentSqlMeasure[] | undefined;
}

/** A Unity Catalog table, view, or metric view the Genie Agent can access. */
export interface GenieAgentTable {
  /** The full three-level name, for example `catalog.schema.table`. */
  identifier?: string | undefined;
  /** Description of the table. */
  description?: string | undefined;
  /** Column settings for the table, sorted by `column`. */
  columnConfigs?: GenieAgentColumnConfig[] | undefined;
}

/** A general text instruction for the Genie Agent. */
export interface GenieAgentTextInstruction {
  /**
   * Identifier of the instruction: 32 lowercase hexadecimal characters, unique within the Genie
   * Agent.
   */
  id?: string | undefined;
  /** The text of the instruction. */
  content?: string | undefined;
}

/** A Unity Catalog volume the Genie Agent can access. */
export interface GenieAgentVolume {
  /**
   * The volume path, for example `/Volumes/catalog/schema/volume`. May name a directory or file
   * within the volume.
   */
  path?: string | undefined;
  /** Description of the volume. */
  description?: string | undefined;
}

/** Request to retrieve a single Genie Agent by its resource name. */
export interface GetGenieAgentRequest {
  /** The resource name of the Genie Agent to retrieve, in the form `agents/{genie_agent_id}`. */
  name?: string | undefined;
}

/** Request to list the Genie Agents in the workspace, one page at a time. */
export interface ListGenieAgentsRequest {
  /**
   * Maximum number of Genie Agents to return per page. Defaults to 20 when unset or 0; values above
   * 100 are coerced to 100. Negative values are rejected with INVALID_PARAMETER_VALUE. With
   * `GENIE_AGENT_VIEW_FULL`, a smaller per-page maximum applies.
   */
  pageSize?: number | undefined;
  /**
   * Pagination token from a previous response's `next_page_token`. A token that was not returned
   * by this method is rejected with INVALID_PARAMETER_VALUE.
   */
  pageToken?: string | undefined;
  /**
   * The fields to return for each Genie Agent. Defaults to `GENIE_AGENT_VIEW_BASIC`. Use
   * `GENIE_AGENT_VIEW_FULL` only when the Genie Agent definitions are needed, since it returns
   * smaller pages.
   */
  view?: GenieAgentView | undefined;
}

/** Response for a list request: a page of Genie Agents plus the token for the next page. */
export interface ListGenieAgentsResponse {
  /** The Genie Agents, with the fields selected by the request's `view`. */
  genieAgents?: GenieAgent[] | undefined;
  /** Token to get the next page of results. Absent when there are no more results. */
  nextPageToken?: string | undefined;
  /**
   * Resource names, in the form `agents/{genie_agent_id}`, of Genie Agents in this page that could
   * not be read and are omitted from `genie_agents`. Populated only for `GENIE_AGENT_VIEW_FULL`. To
   * see why, get the Genie Agent by name; to retry, repeat the request. Other kinds of resource
   * names may be added to this field in the future.
   */
  unreachable?: string[] | undefined;
}

/** Request to update a Genie Agent, applying only the fields named in the `update_mask`. */
export interface UpdateGenieAgentRequest {
  /**
   * The Genie Agent to update. Its `name` identifies the resource; fields named
   * in `update_mask` are applied.
   */
  genieAgent?: GenieAgent | undefined;
  /**
   * The set of fields to update. The mask is required and must name at least one
   * field; an empty or absent mask is rejected with INVALID_PARAMETER_VALUE, as is a path that is
   * not an updatable field.
   *
   * A field named in the mask takes the value from `genie_agent`, even when it is unset there:
   * an unset `description` is cleared; an unset `display_name`, `warehouse_id`, or
   * `definition` is rejected with INVALID_PARAMETER_VALUE; an unset `parent_path` is cleared
   * without moving the Genie Agent. `definition` is replaced as a whole.
   *
   * The one supported path inside `definition` is `definition.resources.sub_agents`, and only
   * alongside `definition`. Naming it makes the sub-agent list exact, so an empty list detaches
   * every sub-agent. Without it, including with `*`, an empty list keeps them.
   *
   * The special value `*` replaces the whole Genie Agent, as if every updatable field were named.
   * It must be the only path in the mask. Prefer naming fields explicitly: with `*`, any field
   * added to Genie Agent later is also replaced, so a client unaware of it may clear it.
   */
  updateMask?: FieldMask<GenieAgent> | undefined;
  /**
   * Etag from a previous read. On mismatch the update fails with ABORTED (metadata changes may
   * already be applied); get the Genie Agent and retry. The update can also fail with
   * TEMPORARILY_UNAVAILABLE; retry it.
   */
  etag?: string | undefined;
}

export const unmarshalCreateGenieAgentRequestSchema: z.ZodType<CreateGenieAgentRequest> =
  z
    .object({
      genie_agent: z
        .lazy(() => unmarshalGenieAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      genie_agent_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      genieAgent: d.genie_agent,
      genieAgentId: d.genie_agent_id,
    }));

export const unmarshalDeleteGenieAgentRequestSchema: z.ZodType<DeleteGenieAgentRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      etag: d.etag,
    }));

export const unmarshalGenieAgentSchema: z.ZodType<GenieAgent> = z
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
    definition: z
      .lazy(() => unmarshalGenieAgentDefinitionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    warehouse_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    parent_path: z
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
    effective_parent_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    displayName: d.display_name,
    description: d.description,
    definition: d.definition,
    warehouseId: d.warehouse_id,
    parentPath: d.parent_path,
    etag: d.etag,
    createTime: d.create_time,
    updateTime: d.update_time,
    effectiveParentPath: d.effective_parent_path,
  }));

export const unmarshalGenieAgentBenchmarkAnswerSchema: z.ZodType<GenieAgentBenchmarkAnswer> =
  z
    .object({
      format: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      format: d.format,
      content: d.content,
    }));

export const unmarshalGenieAgentBenchmarkQuestionSchema: z.ZodType<GenieAgentBenchmarkQuestion> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      question: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      answer: z
        .array(z.lazy(() => unmarshalGenieAgentBenchmarkAnswerSchema))
        .nullish()
        .transform(v => v ?? undefined),
      evaluation_note: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      question: d.question,
      answer: d.answer,
      evaluationNote: d.evaluation_note,
    }));

export const unmarshalGenieAgentBenchmarksSchema: z.ZodType<GenieAgentBenchmarks> =
  z
    .object({
      questions: z
        .array(z.lazy(() => unmarshalGenieAgentBenchmarkQuestionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      questions: d.questions,
    }));

export const unmarshalGenieAgentColumnConfigSchema: z.ZodType<GenieAgentColumnConfig> =
  z
    .object({
      column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      synonyms: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      exclude: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      enable_format_assistance: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      enable_entity_matching: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      column: d.column,
      description: d.description,
      synonyms: d.synonyms,
      exclude: d.exclude,
      enableFormatAssistance: d.enable_format_assistance,
      enableEntityMatching: d.enable_entity_matching,
      displayName: d.display_name,
    }));

export const unmarshalGenieAgentConfigSchema: z.ZodType<GenieAgentConfig> = z
  .object({
    sample_questions: z
      .array(z.lazy(() => unmarshalGenieAgentSampleQuestionSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    sampleQuestions: d.sample_questions,
  }));

export const unmarshalGenieAgentDefinitionSchema: z.ZodType<GenieAgentDefinition> =
  z
    .object({
      config: z
        .lazy(() => unmarshalGenieAgentConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
      resources: z
        .lazy(() => unmarshalGenieAgentResourcesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instructions: z
        .lazy(() => unmarshalGenieAgentInstructionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      benchmarks: z
        .lazy(() => unmarshalGenieAgentBenchmarksSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      config: d.config,
      resources: d.resources,
      instructions: d.instructions,
      benchmarks: d.benchmarks,
    }));

export const unmarshalGenieAgentExampleQuestionSqlSchema: z.ZodType<GenieAgentExampleQuestionSql> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      question: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      parameters: z
        .array(z.lazy(() => unmarshalGenieAgentSqlParameterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      usage_guidance: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      question: d.question,
      sql: d.sql,
      parameters: d.parameters,
      usageGuidance: d.usage_guidance,
    }));

export const unmarshalGenieAgentInstructionsSchema: z.ZodType<GenieAgentInstructions> =
  z
    .object({
      text_instruction: z
        .lazy(() => unmarshalGenieAgentTextInstructionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      example_question_sqls: z
        .array(z.lazy(() => unmarshalGenieAgentExampleQuestionSqlSchema))
        .nullish()
        .transform(v => v ?? undefined),
      join_specs: z
        .array(z.lazy(() => unmarshalGenieAgentJoinSpecSchema))
        .nullish()
        .transform(v => v ?? undefined),
      sql_snippets: z
        .lazy(() => unmarshalGenieAgentSqlSnippetsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      textInstruction: d.text_instruction,
      exampleQuestionSqls: d.example_question_sqls,
      joinSpecs: d.join_specs,
      sqlSnippets: d.sql_snippets,
    }));

export const unmarshalGenieAgentJoinSourceSchema: z.ZodType<GenieAgentJoinSource> =
  z
    .object({
      identifier: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      identifier: d.identifier,
      alias: d.alias,
    }));

export const unmarshalGenieAgentJoinSpecSchema: z.ZodType<GenieAgentJoinSpec> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      left: z
        .lazy(() => unmarshalGenieAgentJoinSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      right: z
        .lazy(() => unmarshalGenieAgentJoinSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      relationship_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instruction: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      left: d.left,
      right: d.right,
      sql: d.sql,
      relationshipType: d.relationship_type,
      comment: d.comment,
      instruction: d.instruction,
    }));

export const unmarshalGenieAgentMcpConnectionSchema: z.ZodType<GenieAgentMcpConnection> =
  z
    .object({
      mcp_connection: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      mcpConnection: d.mcp_connection,
    }));

export const unmarshalGenieAgentResourcesSchema: z.ZodType<GenieAgentResources> =
  z
    .object({
      tables: z
        .array(z.lazy(() => unmarshalGenieAgentTableSchema))
        .nullish()
        .transform(v => v ?? undefined),
      volumes: z
        .array(z.lazy(() => unmarshalGenieAgentVolumeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      mcp_connections: z
        .array(z.lazy(() => unmarshalGenieAgentMcpConnectionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      sql_functions: z
        .array(z.lazy(() => unmarshalGenieAgentSqlFunctionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tables: d.tables,
      volumes: d.volumes,
      mcpConnections: d.mcp_connections,
      sqlFunctions: d.sql_functions,
    }));

export const unmarshalGenieAgentSampleQuestionSchema: z.ZodType<GenieAgentSampleQuestion> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      question: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      question: d.question,
    }));

export const unmarshalGenieAgentSqlExpressionSchema: z.ZodType<GenieAgentSqlExpression> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instruction: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      synonyms: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      alias: d.alias,
      sql: d.sql,
      displayName: d.display_name,
      instruction: d.instruction,
      synonyms: d.synonyms,
    }));

export const unmarshalGenieAgentSqlFilterSchema: z.ZodType<GenieAgentSqlFilter> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instruction: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      synonyms: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      sql: d.sql,
      displayName: d.display_name,
      instruction: d.instruction,
      synonyms: d.synonyms,
    }));

export const unmarshalGenieAgentSqlFunctionSchema: z.ZodType<GenieAgentSqlFunction> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      identifier: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      identifier: d.identifier,
    }));

export const unmarshalGenieAgentSqlMeasureSchema: z.ZodType<GenieAgentSqlMeasure> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sql: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instruction: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      synonyms: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      alias: d.alias,
      sql: d.sql,
      displayName: d.display_name,
      instruction: d.instruction,
      synonyms: d.synonyms,
    }));

export const unmarshalGenieAgentSqlParameterSchema: z.ZodType<GenieAgentSqlParameter> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type_hint: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_value: z
        .lazy(() => unmarshalGenieAgentSqlParameterDefaultValueSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      typeHint: d.type_hint,
      description: d.description,
      defaultValue: d.default_value,
    }));

export const unmarshalGenieAgentSqlParameterDefaultRangeSchema: z.ZodType<GenieAgentSqlParameterDefaultRange> =
  z
    .object({
      min: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      min: d.min,
      max: d.max,
    }));

export const unmarshalGenieAgentSqlParameterDefaultValueSchema: z.ZodType<GenieAgentSqlParameterDefaultValue> =
  z
    .object({
      values: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      value_range: z
        .lazy(() => unmarshalGenieAgentSqlParameterDefaultRangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      values: d.values,
      valueRange: d.value_range,
    }));

export const unmarshalGenieAgentSqlSnippetsSchema: z.ZodType<GenieAgentSqlSnippets> =
  z
    .object({
      filters: z
        .array(z.lazy(() => unmarshalGenieAgentSqlFilterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      expressions: z
        .array(z.lazy(() => unmarshalGenieAgentSqlExpressionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      measures: z
        .array(z.lazy(() => unmarshalGenieAgentSqlMeasureSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filters: d.filters,
      expressions: d.expressions,
      measures: d.measures,
    }));

export const unmarshalGenieAgentTableSchema: z.ZodType<GenieAgentTable> = z
  .object({
    identifier: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    column_configs: z
      .array(z.lazy(() => unmarshalGenieAgentColumnConfigSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    identifier: d.identifier,
    description: d.description,
    columnConfigs: d.column_configs,
  }));

export const unmarshalGenieAgentTextInstructionSchema: z.ZodType<GenieAgentTextInstruction> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      content: d.content,
    }));

export const unmarshalGenieAgentVolumeSchema: z.ZodType<GenieAgentVolume> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
    description: d.description,
  }));

export const unmarshalGetGenieAgentRequestSchema: z.ZodType<GetGenieAgentRequest> =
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

export const unmarshalListGenieAgentsRequestSchema: z.ZodType<ListGenieAgentsRequest> =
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
      view: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      view: d.view,
    }));

export const unmarshalListGenieAgentsResponseSchema: z.ZodType<ListGenieAgentsResponse> =
  z
    .object({
      genie_agents: z
        .array(z.lazy(() => unmarshalGenieAgentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      unreachable: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      genieAgents: d.genie_agents,
      nextPageToken: d.next_page_token,
      unreachable: d.unreachable,
    }));

export const unmarshalUpdateGenieAgentRequestSchema: z.ZodType<UpdateGenieAgentRequest> =
  z
    .object({
      genie_agent: z
        .lazy(() => unmarshalGenieAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<GenieAgent>(s, genieAgentFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      genieAgent: d.genie_agent,
      updateMask: d.update_mask,
      etag: d.etag,
    }));

export const marshalCreateGenieAgentRequestSchema: z.ZodType = z
  .object({
    genieAgent: z.lazy(() => marshalGenieAgentSchema).optional(),
    genieAgentId: z.string().optional(),
  })
  .transform(d => ({
    genie_agent: d.genieAgent,
    genie_agent_id: d.genieAgentId,
  }));

export const marshalDeleteGenieAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    etag: d.etag,
  }));

export const marshalGenieAgentSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    definition: z.lazy(() => marshalGenieAgentDefinitionSchema).optional(),
    warehouseId: z.string().optional(),
    parentPath: z.string().optional(),
    etag: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    effectiveParentPath: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    description: d.description,
    definition: d.definition,
    warehouse_id: d.warehouseId,
    parent_path: d.parentPath,
    etag: d.etag,
    create_time: d.createTime,
    update_time: d.updateTime,
    effective_parent_path: d.effectiveParentPath,
  }));

export const marshalGenieAgentBenchmarkAnswerSchema: z.ZodType = z
  .object({
    format: z.string().optional(),
    content: z.string().optional(),
  })
  .transform(d => ({
    format: d.format,
    content: d.content,
  }));

export const marshalGenieAgentBenchmarkQuestionSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    question: z.string().optional(),
    answer: z
      .array(z.lazy(() => marshalGenieAgentBenchmarkAnswerSchema))
      .optional(),
    evaluationNote: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    question: d.question,
    answer: d.answer,
    evaluation_note: d.evaluationNote,
  }));

export const marshalGenieAgentBenchmarksSchema: z.ZodType = z
  .object({
    questions: z
      .array(z.lazy(() => marshalGenieAgentBenchmarkQuestionSchema))
      .optional(),
  })
  .transform(d => ({
    questions: d.questions,
  }));

export const marshalGenieAgentColumnConfigSchema: z.ZodType = z
  .object({
    column: z.string().optional(),
    description: z.string().optional(),
    synonyms: z.array(z.string()).optional(),
    exclude: z.boolean().optional(),
    enableFormatAssistance: z.boolean().optional(),
    enableEntityMatching: z.boolean().optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    column: d.column,
    description: d.description,
    synonyms: d.synonyms,
    exclude: d.exclude,
    enable_format_assistance: d.enableFormatAssistance,
    enable_entity_matching: d.enableEntityMatching,
    display_name: d.displayName,
  }));

export const marshalGenieAgentConfigSchema: z.ZodType = z
  .object({
    sampleQuestions: z
      .array(z.lazy(() => marshalGenieAgentSampleQuestionSchema))
      .optional(),
  })
  .transform(d => ({
    sample_questions: d.sampleQuestions,
  }));

export const marshalGenieAgentDefinitionSchema: z.ZodType = z
  .object({
    config: z.lazy(() => marshalGenieAgentConfigSchema).optional(),
    resources: z.lazy(() => marshalGenieAgentResourcesSchema).optional(),
    instructions: z.lazy(() => marshalGenieAgentInstructionsSchema).optional(),
    benchmarks: z.lazy(() => marshalGenieAgentBenchmarksSchema).optional(),
  })
  .transform(d => ({
    config: d.config,
    resources: d.resources,
    instructions: d.instructions,
    benchmarks: d.benchmarks,
  }));

export const marshalGenieAgentExampleQuestionSqlSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    question: z.string().optional(),
    sql: z.string().optional(),
    parameters: z
      .array(z.lazy(() => marshalGenieAgentSqlParameterSchema))
      .optional(),
    usageGuidance: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    question: d.question,
    sql: d.sql,
    parameters: d.parameters,
    usage_guidance: d.usageGuidance,
  }));

export const marshalGenieAgentInstructionsSchema: z.ZodType = z
  .object({
    textInstruction: z
      .lazy(() => marshalGenieAgentTextInstructionSchema)
      .optional(),
    exampleQuestionSqls: z
      .array(z.lazy(() => marshalGenieAgentExampleQuestionSqlSchema))
      .optional(),
    joinSpecs: z
      .array(z.lazy(() => marshalGenieAgentJoinSpecSchema))
      .optional(),
    sqlSnippets: z.lazy(() => marshalGenieAgentSqlSnippetsSchema).optional(),
  })
  .transform(d => ({
    text_instruction: d.textInstruction,
    example_question_sqls: d.exampleQuestionSqls,
    join_specs: d.joinSpecs,
    sql_snippets: d.sqlSnippets,
  }));

export const marshalGenieAgentJoinSourceSchema: z.ZodType = z
  .object({
    identifier: z.string().optional(),
    alias: z.string().optional(),
  })
  .transform(d => ({
    identifier: d.identifier,
    alias: d.alias,
  }));

export const marshalGenieAgentJoinSpecSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    left: z.lazy(() => marshalGenieAgentJoinSourceSchema).optional(),
    right: z.lazy(() => marshalGenieAgentJoinSourceSchema).optional(),
    sql: z.string().optional(),
    relationshipType: z.string().optional(),
    comment: z.string().optional(),
    instruction: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    left: d.left,
    right: d.right,
    sql: d.sql,
    relationship_type: d.relationshipType,
    comment: d.comment,
    instruction: d.instruction,
  }));

export const marshalGenieAgentMcpConnectionSchema: z.ZodType = z
  .object({
    mcpConnection: z.string().optional(),
  })
  .transform(d => ({
    mcp_connection: d.mcpConnection,
  }));

export const marshalGenieAgentResourcesSchema: z.ZodType = z
  .object({
    tables: z.array(z.lazy(() => marshalGenieAgentTableSchema)).optional(),
    volumes: z.array(z.lazy(() => marshalGenieAgentVolumeSchema)).optional(),
    mcpConnections: z
      .array(z.lazy(() => marshalGenieAgentMcpConnectionSchema))
      .optional(),
    sqlFunctions: z
      .array(z.lazy(() => marshalGenieAgentSqlFunctionSchema))
      .optional(),
  })
  .transform(d => ({
    tables: d.tables,
    volumes: d.volumes,
    mcp_connections: d.mcpConnections,
    sql_functions: d.sqlFunctions,
  }));

export const marshalGenieAgentSampleQuestionSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    question: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    question: d.question,
  }));

export const marshalGenieAgentSqlExpressionSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    alias: z.string().optional(),
    sql: z.string().optional(),
    displayName: z.string().optional(),
    instruction: z.string().optional(),
    synonyms: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    alias: d.alias,
    sql: d.sql,
    display_name: d.displayName,
    instruction: d.instruction,
    synonyms: d.synonyms,
  }));

export const marshalGenieAgentSqlFilterSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    sql: z.string().optional(),
    displayName: z.string().optional(),
    instruction: z.string().optional(),
    synonyms: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    sql: d.sql,
    display_name: d.displayName,
    instruction: d.instruction,
    synonyms: d.synonyms,
  }));

export const marshalGenieAgentSqlFunctionSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    identifier: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    identifier: d.identifier,
  }));

export const marshalGenieAgentSqlMeasureSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    alias: z.string().optional(),
    sql: z.string().optional(),
    displayName: z.string().optional(),
    instruction: z.string().optional(),
    synonyms: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    alias: d.alias,
    sql: d.sql,
    display_name: d.displayName,
    instruction: d.instruction,
    synonyms: d.synonyms,
  }));

export const marshalGenieAgentSqlParameterSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeHint: z.string().optional(),
    description: z.string().optional(),
    defaultValue: z
      .lazy(() => marshalGenieAgentSqlParameterDefaultValueSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    type_hint: d.typeHint,
    description: d.description,
    default_value: d.defaultValue,
  }));

export const marshalGenieAgentSqlParameterDefaultRangeSchema: z.ZodType = z
  .object({
    min: z.string().optional(),
    max: z.string().optional(),
  })
  .transform(d => ({
    min: d.min,
    max: d.max,
  }));

export const marshalGenieAgentSqlParameterDefaultValueSchema: z.ZodType = z
  .object({
    values: z.array(z.string()).optional(),
    valueRange: z
      .lazy(() => marshalGenieAgentSqlParameterDefaultRangeSchema)
      .optional(),
  })
  .transform(d => ({
    values: d.values,
    value_range: d.valueRange,
  }));

export const marshalGenieAgentSqlSnippetsSchema: z.ZodType = z
  .object({
    filters: z.array(z.lazy(() => marshalGenieAgentSqlFilterSchema)).optional(),
    expressions: z
      .array(z.lazy(() => marshalGenieAgentSqlExpressionSchema))
      .optional(),
    measures: z
      .array(z.lazy(() => marshalGenieAgentSqlMeasureSchema))
      .optional(),
  })
  .transform(d => ({
    filters: d.filters,
    expressions: d.expressions,
    measures: d.measures,
  }));

export const marshalGenieAgentTableSchema: z.ZodType = z
  .object({
    identifier: z.string().optional(),
    description: z.string().optional(),
    columnConfigs: z
      .array(z.lazy(() => marshalGenieAgentColumnConfigSchema))
      .optional(),
  })
  .transform(d => ({
    identifier: d.identifier,
    description: d.description,
    column_configs: d.columnConfigs,
  }));

export const marshalGenieAgentTextInstructionSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    content: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    content: d.content,
  }));

export const marshalGenieAgentVolumeSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
    description: d.description,
  }));

export const marshalGetGenieAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListGenieAgentsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    view: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    view: d.view,
  }));

export const marshalListGenieAgentsResponseSchema: z.ZodType = z
  .object({
    genieAgents: z.array(z.lazy(() => marshalGenieAgentSchema)).optional(),
    nextPageToken: z.string().optional(),
    unreachable: z.array(z.string()).optional(),
  })
  .transform(d => ({
    genie_agents: d.genieAgents,
    next_page_token: d.nextPageToken,
    unreachable: d.unreachable,
  }));

export const marshalUpdateGenieAgentRequestSchema: z.ZodType = z
  .object({
    genieAgent: z.lazy(() => marshalGenieAgentSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    genie_agent: d.genieAgent,
    update_mask: d.updateMask,
    etag: d.etag,
  }));

const genieAgentFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  definition: {
    wire: 'definition',
    children: () => genieAgentDefinitionFieldMaskSchema,
  },
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  effectiveParentPath: {wire: 'effective_parent_path'},
  etag: {wire: 'etag'},
  name: {wire: 'name'},
  parentPath: {wire: 'parent_path'},
  updateTime: {wire: 'update_time'},
  warehouseId: {wire: 'warehouse_id'},
};

export function genieAgentFieldMask(...paths: string[]): FieldMask<GenieAgent> {
  return FieldMask.build<GenieAgent>(paths, genieAgentFieldMaskSchema);
}

const genieAgentBenchmarksFieldMaskSchema: FieldMaskSchema = {
  questions: {wire: 'questions'},
};

const genieAgentConfigFieldMaskSchema: FieldMaskSchema = {
  sampleQuestions: {wire: 'sample_questions'},
};

const genieAgentDefinitionFieldMaskSchema: FieldMaskSchema = {
  benchmarks: {
    wire: 'benchmarks',
    children: () => genieAgentBenchmarksFieldMaskSchema,
  },
  config: {wire: 'config', children: () => genieAgentConfigFieldMaskSchema},
  instructions: {
    wire: 'instructions',
    children: () => genieAgentInstructionsFieldMaskSchema,
  },
  resources: {
    wire: 'resources',
    children: () => genieAgentResourcesFieldMaskSchema,
  },
};

const genieAgentInstructionsFieldMaskSchema: FieldMaskSchema = {
  exampleQuestionSqls: {wire: 'example_question_sqls'},
  joinSpecs: {wire: 'join_specs'},
  sqlSnippets: {
    wire: 'sql_snippets',
    children: () => genieAgentSqlSnippetsFieldMaskSchema,
  },
  textInstruction: {
    wire: 'text_instruction',
    children: () => genieAgentTextInstructionFieldMaskSchema,
  },
};

const genieAgentResourcesFieldMaskSchema: FieldMaskSchema = {
  mcpConnections: {wire: 'mcp_connections'},
  sqlFunctions: {wire: 'sql_functions'},
  tables: {wire: 'tables'},
  volumes: {wire: 'volumes'},
};

const genieAgentSqlSnippetsFieldMaskSchema: FieldMaskSchema = {
  expressions: {wire: 'expressions'},
  filters: {wire: 'filters'},
  measures: {wire: 'measures'},
};

const genieAgentTextInstructionFieldMaskSchema: FieldMaskSchema = {
  content: {wire: 'content'},
  id: {wire: 'id'},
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

/** Converts CreateGenieAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateGenieAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateGenieAgentRequest): string =>
    jsonBigint.stringify(marshalCreateGenieAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateGenieAgentRequest =>
    unmarshalCreateGenieAgentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteGenieAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteGenieAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteGenieAgentRequest): string =>
    jsonBigint.stringify(marshalDeleteGenieAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteGenieAgentRequest =>
    unmarshalDeleteGenieAgentRequestSchema.parse(parseJson(json)),
};

/** Converts GenieAgent messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgent = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgent): string =>
    jsonBigint.stringify(marshalGenieAgentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgent =>
    unmarshalGenieAgentSchema.parse(parseJson(json)),
};

/** Converts GenieAgentBenchmarkAnswer messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentBenchmarkAnswer = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentBenchmarkAnswer): string =>
    jsonBigint.stringify(marshalGenieAgentBenchmarkAnswerSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentBenchmarkAnswer =>
    unmarshalGenieAgentBenchmarkAnswerSchema.parse(parseJson(json)),
};

/** Converts GenieAgentBenchmarkQuestion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentBenchmarkQuestion = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentBenchmarkQuestion): string =>
    jsonBigint.stringify(
      marshalGenieAgentBenchmarkQuestionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentBenchmarkQuestion =>
    unmarshalGenieAgentBenchmarkQuestionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentBenchmarks messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentBenchmarks = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentBenchmarks): string =>
    jsonBigint.stringify(marshalGenieAgentBenchmarksSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentBenchmarks =>
    unmarshalGenieAgentBenchmarksSchema.parse(parseJson(json)),
};

/** Converts GenieAgentColumnConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentColumnConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentColumnConfig): string =>
    jsonBigint.stringify(marshalGenieAgentColumnConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentColumnConfig =>
    unmarshalGenieAgentColumnConfigSchema.parse(parseJson(json)),
};

/** Converts GenieAgentConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentConfig): string =>
    jsonBigint.stringify(marshalGenieAgentConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentConfig =>
    unmarshalGenieAgentConfigSchema.parse(parseJson(json)),
};

/** Converts GenieAgentDefinition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentDefinition = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentDefinition): string =>
    jsonBigint.stringify(marshalGenieAgentDefinitionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentDefinition =>
    unmarshalGenieAgentDefinitionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentExampleQuestionSql messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentExampleQuestionSql = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentExampleQuestionSql): string =>
    jsonBigint.stringify(
      marshalGenieAgentExampleQuestionSqlSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentExampleQuestionSql =>
    unmarshalGenieAgentExampleQuestionSqlSchema.parse(parseJson(json)),
};

/** Converts GenieAgentInstructions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentInstructions = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentInstructions): string =>
    jsonBigint.stringify(marshalGenieAgentInstructionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentInstructions =>
    unmarshalGenieAgentInstructionsSchema.parse(parseJson(json)),
};

/** Converts GenieAgentJoinSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentJoinSource = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentJoinSource): string =>
    jsonBigint.stringify(marshalGenieAgentJoinSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentJoinSource =>
    unmarshalGenieAgentJoinSourceSchema.parse(parseJson(json)),
};

/** Converts GenieAgentJoinSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentJoinSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentJoinSpec): string =>
    jsonBigint.stringify(marshalGenieAgentJoinSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentJoinSpec =>
    unmarshalGenieAgentJoinSpecSchema.parse(parseJson(json)),
};

/** Converts GenieAgentMcpConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentMcpConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentMcpConnection): string =>
    jsonBigint.stringify(marshalGenieAgentMcpConnectionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentMcpConnection =>
    unmarshalGenieAgentMcpConnectionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentResources messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentResources = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentResources): string =>
    jsonBigint.stringify(marshalGenieAgentResourcesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentResources =>
    unmarshalGenieAgentResourcesSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSampleQuestion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSampleQuestion = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSampleQuestion): string =>
    jsonBigint.stringify(marshalGenieAgentSampleQuestionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSampleQuestion =>
    unmarshalGenieAgentSampleQuestionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlExpression messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlExpression = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlExpression): string =>
    jsonBigint.stringify(marshalGenieAgentSqlExpressionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlExpression =>
    unmarshalGenieAgentSqlExpressionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlFilter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlFilter = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlFilter): string =>
    jsonBigint.stringify(marshalGenieAgentSqlFilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlFilter =>
    unmarshalGenieAgentSqlFilterSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlFunction): string =>
    jsonBigint.stringify(marshalGenieAgentSqlFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlFunction =>
    unmarshalGenieAgentSqlFunctionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlMeasure messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlMeasure = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlMeasure): string =>
    jsonBigint.stringify(marshalGenieAgentSqlMeasureSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlMeasure =>
    unmarshalGenieAgentSqlMeasureSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlParameter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlParameter = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlParameter): string =>
    jsonBigint.stringify(marshalGenieAgentSqlParameterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlParameter =>
    unmarshalGenieAgentSqlParameterSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlParameterDefaultRange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlParameterDefaultRange = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlParameterDefaultRange): string =>
    jsonBigint.stringify(
      marshalGenieAgentSqlParameterDefaultRangeSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlParameterDefaultRange =>
    unmarshalGenieAgentSqlParameterDefaultRangeSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlParameterDefaultValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlParameterDefaultValue = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlParameterDefaultValue): string =>
    jsonBigint.stringify(
      marshalGenieAgentSqlParameterDefaultValueSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlParameterDefaultValue =>
    unmarshalGenieAgentSqlParameterDefaultValueSchema.parse(parseJson(json)),
};

/** Converts GenieAgentSqlSnippets messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentSqlSnippets = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentSqlSnippets): string =>
    jsonBigint.stringify(marshalGenieAgentSqlSnippetsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentSqlSnippets =>
    unmarshalGenieAgentSqlSnippetsSchema.parse(parseJson(json)),
};

/** Converts GenieAgentTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentTable = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentTable): string =>
    jsonBigint.stringify(marshalGenieAgentTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentTable =>
    unmarshalGenieAgentTableSchema.parse(parseJson(json)),
};

/** Converts GenieAgentTextInstruction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentTextInstruction = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentTextInstruction): string =>
    jsonBigint.stringify(marshalGenieAgentTextInstructionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentTextInstruction =>
    unmarshalGenieAgentTextInstructionSchema.parse(parseJson(json)),
};

/** Converts GenieAgentVolume messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieAgentVolume = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieAgentVolume): string =>
    jsonBigint.stringify(marshalGenieAgentVolumeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieAgentVolume =>
    unmarshalGenieAgentVolumeSchema.parse(parseJson(json)),
};

/** Converts GetGenieAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetGenieAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetGenieAgentRequest): string =>
    jsonBigint.stringify(marshalGetGenieAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetGenieAgentRequest =>
    unmarshalGetGenieAgentRequestSchema.parse(parseJson(json)),
};

/** Converts ListGenieAgentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGenieAgentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGenieAgentsRequest): string =>
    jsonBigint.stringify(marshalListGenieAgentsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGenieAgentsRequest =>
    unmarshalListGenieAgentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListGenieAgentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListGenieAgentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListGenieAgentsResponse): string =>
    jsonBigint.stringify(marshalListGenieAgentsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListGenieAgentsResponse =>
    unmarshalListGenieAgentsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateGenieAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateGenieAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateGenieAgentRequest): string =>
    jsonBigint.stringify(marshalUpdateGenieAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateGenieAgentRequest =>
    unmarshalUpdateGenieAgentRequestSchema.parse(parseJson(json)),
};
