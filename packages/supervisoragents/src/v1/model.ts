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

/** <Databricks> app. Supported app: custom mcp, custom agent. */
export interface App {
  /** The name of the Databricks app. */
  name?: string | undefined;
}

/** Create an example. */
export interface CreateExampleRequest {
  /**
   * Parent resource where this example will be created.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  parent?: string | undefined;
  /** The example to create under the parent Supervisor Agent. */
  example?: Example | undefined;
}

export interface CreateSupervisorAgentRequest {
  /** The Supervisor Agent to create. */
  supervisorAgent?: SupervisorAgent | undefined;
}

export interface CreateToolRequest {
  /**
   * Parent resource where this tool will be created.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  parent?: string | undefined;
  /** The tool to create. */
  tool?: Tool | undefined;
  /**
   * The ID to use for the tool. It becomes the final component of the tool's resource name.
   * It can contain letters, digits, underscores, periods and hyphens, and must be 4 to 63
   * characters long.
   */
  toolId?: string | undefined;
}

/** Delete an example. */
export interface DeleteExampleRequest {
  /**
   * The resource name of the example to delete.
   * Format: supervisor-agents/{supervisor_agent_id}/examples/{example_id}
   */
  name?: string | undefined;
}

export interface DeleteSupervisorAgentRequest {
  /**
   * The resource name of the Supervisor Agent.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  name?: string | undefined;
}

export interface DeleteToolRequest {
  /**
   * The resource name of the Tool.
   * Format: supervisor-agents/{supervisor_agent_id}/tools/{tool_id}
   */
  name?: string | undefined;
}

/**
 * An example associated with a Supervisor Agent.
 * An example is a sample question with guidelines for answering it. The agent uses its
 * examples to steer how it answers matching questions.
 */
export interface Example {
  /**
   * The resource name of the example.
   * Format: supervisor-agents/{supervisor_agent_id}/examples/{example_id}
   * The server assigns the name when the example is created.
   */
  name?: string | undefined;
  /** The sample question the example teaches the agent to answer. */
  question?: string | undefined;
  /** Guidelines for answering the question, such as which tool to use or how to cite sources. */
  guidelines?: string[] | undefined;
  /** The universally unique identifier (UUID) of the example. It is the last segment of `name`. */
  exampleId?: string | undefined;
}

export interface GenieSpace {
  /** Deprecated: The ID of the Genie space to attach. */
  id?: string | undefined;
}

/** Get an example. */
export interface GetExampleRequest {
  /**
   * The resource name of the example.
   * Format: supervisor-agents/{supervisor_agent_id}/examples/{example_id}
   */
  name?: string | undefined;
}

export interface GetSupervisorAgentRequest {
  /**
   * The resource name of the Supervisor Agent.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  name?: string | undefined;
}

export interface GetToolRequest {
  /**
   * The resource name of the Tool.
   * Format: supervisor-agents/{supervisor_agent_id}/tools/{tool_id}
   */
  name?: string | undefined;
}

export interface KnowledgeAssistant {
  /** Deprecated: use knowledge_assistant_id instead. */
  servingEndpointName?: string | undefined;
  /** The ID of the knowledge assistant. */
  knowledgeAssistantId?: string | undefined;
}

/** List examples. */
export interface ListExamplesRequest {
  /**
   * Parent resource to list from.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  parent?: string | undefined;
  /**
   * The maximum number of examples to return.
   * If unspecified, at most 100 examples will be returned.
   * The maximum value is 100; values above 100 will be coerced to 100.
   */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListExamples` call.
   * Provide this to retrieve the subsequent page.
   * If unspecified, the first page will be returned.
   */
  pageToken?: string | undefined;
}

/** A list of Supervisor Agent examples. */
export interface ListExamplesResponse {
  examples?: Example[] | undefined;
  /**
   * A token that can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

export interface ListSupervisorAgentsRequest {
  /**
   * The maximum number of supervisor agents to return.
   * If unspecified, at most 100 supervisor agents will be returned.
   * The maximum value is 100; values above 100 will be coerced to 100.
   */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListSupervisorAgents` call.
   * Provide this to retrieve the subsequent page.
   * If unspecified, the first page will be returned.
   */
  pageToken?: string | undefined;
}

export interface ListSupervisorAgentsResponse {
  supervisorAgents?: SupervisorAgent[] | undefined;
  /**
   * A token that can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

export interface ListToolsRequest {
  /**
   * Parent resource to list from.
   * Format: supervisor-agents/{supervisor_agent_id}
   */
  parent?: string | undefined;
  /**
   * The maximum number of tools to return.
   * If unspecified, at most 100 tools will be returned.
   * The maximum value is 100; values above 100 will be coerced to 100.
   */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListTools` call.
   * Provide this to retrieve the subsequent page.
   * If unspecified, the first page will be returned.
   */
  pageToken?: string | undefined;
}

export interface ListToolsResponse {
  tools?: Tool[] | undefined;
  /**
   * A token that can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

/**
 * A Supervisor Agent coordinates tools and subagents, such as Genie Agents, Knowledge Assistants,
 * Unity Catalog functions, MCP servers and agent endpoints, to answer requests that span several
 * domains. It is served through its own serving endpoint. Tools and subagents are managed through
 * the Tool resource. See
 * https://docs.databricks.com/aws/en/generative-ai/agent-bricks/multi-agent-supervisor for the
 * product documentation.
 */
export interface SupervisorAgent {
  /**
   * The resource name of the Supervisor Agent.
   * Format: supervisor-agents/{supervisor_agent_id}
   * The server assigns the name when the agent is created.
   */
  name?: string | undefined;
  /**
   * The display name of the Supervisor Agent. It must be unique among the agents in the workspace.
   * Creating an agent with a display name that is already in use fails with ALREADY_EXISTS.
   */
  displayName?: string | undefined;
  /** A summary of what the agent does. It is shown to users of the agent. */
  description?: string | undefined;
  /**
   * Natural-language guidelines for how the supervisor should respond and how it should delegate
   * requests to its tools and subagents.
   */
  instructions?: string | undefined;
  /** Deprecated: Use supervisor_agent_id instead. This field is no longer populated. */
  id?: string | undefined;
  /** The universally unique identifier (UUID) of the Supervisor Agent. It is the last segment of `name`. */
  supervisorAgentId?: string | undefined;
  /** The email address of the user who created the Supervisor Agent. */
  creator?: string | undefined;
  /** The time at which the Supervisor Agent was created, as an RFC 3339 timestamp. */
  createTime?: Temporal.Instant | undefined;
  /**
   * The name of the Model Serving endpoint that serves the Supervisor Agent. Query this endpoint to
   * chat with the agent.
   */
  endpointName?: string | undefined;
  /** The ID of the MLflow experiment that is created together with the Supervisor Agent. */
  experimentId?: string | undefined;
}

export interface Tool {
  /**
   * The resource name of the Tool.
   * Format: supervisor-agents/{supervisor_agent_id}/tools/{tool_id}
   * The server builds the name from the parent agent and the tool ID.
   */
  name?: string | undefined;
  /** Deprecated: Use tool_id instead. */
  id?: string | undefined;
  /**
   * The type of tool to attach. It must match the spec field that is set in the same request:
   * "genie_space", "knowledge_assistant", "uc_function", "uc_connection", "app", or "volume".
   */
  toolType?: string | undefined;
  /** Specification for the tool type. */
  spec?:
    | {$case: 'genieSpace'; genieSpace: GenieSpace}
    | {$case: 'knowledgeAssistant'; knowledgeAssistant: KnowledgeAssistant}
    | {$case: 'ucFunction'; ucFunction: UcFunction}
    | {$case: 'app'; app: App}
    | {$case: 'volume'; volume: Volume}
    | {$case: 'ucConnection'; ucConnection: UcConnection}
    | undefined;
  /** A description of what the tool does. It is shown to users of the Supervisor Agent. */
  description?: string | undefined;
  /** The ID of the tool. It is the last segment of `name`. */
  toolId?: string | undefined;
}

/** Databricks UC connection. Supported connection: external mcp server. */
export interface UcConnection {
  /** The name of the Unity Catalog connection. */
  name?: string | undefined;
}

export interface UcFunction {
  /** The full name of the Unity Catalog function, in the format catalog.schema.function_name. */
  name?: string | undefined;
}

/** Update an example. */
export interface UpdateExampleRequest {
  /**
   * The resource name of the example to update.
   * Format: supervisor-agents/{supervisor_agent_id}/examples/{example_id}
   */
  name?: string | undefined;
  example?: Example | undefined;
  /**
   * Comma-delimited list of fields to update on the example.
   * Allowed values: `question`, `guidelines`.
   * Examples:
   * - `question`
   * - `question,guidelines`
   */
  updateMask?: FieldMask<Example> | undefined;
}

export interface UpdateSupervisorAgentRequest {
  /**
   * The Supervisor Agent to update. `name` identifies the agent. The other fields carry the new values
   * for the paths listed in `update_mask`.
   */
  supervisorAgent?: SupervisorAgent | undefined;
  /**
   * Comma-separated list of the fields to update. Supported values are `display_name`, `description`
   * and `instructions`. The request fails if the mask is empty or names any other field.
   */
  updateMask?: FieldMask<SupervisorAgent> | undefined;
}

export interface UpdateToolRequest {
  /** The Tool to update. */
  tool?: Tool | undefined;
  /**
   * Comma-separated list of fields to update. The only supported value is `description`.
   * The request fails if the mask is empty or names any other field.
   */
  updateMask?: FieldMask<Tool> | undefined;
}

export interface Volume {
  /** The full name of the Unity Catalog volume, in the format catalog.schema.volume_name. */
  name?: string | undefined;
}

export const unmarshalAppSchema: z.ZodType<App> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalCreateExampleRequestSchema: z.ZodType<CreateExampleRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      example: z
        .lazy(() => unmarshalExampleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      example: d.example,
    }));

export const unmarshalCreateSupervisorAgentRequestSchema: z.ZodType<CreateSupervisorAgentRequest> =
  z
    .object({
      supervisor_agent: z
        .lazy(() => unmarshalSupervisorAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      supervisorAgent: d.supervisor_agent,
    }));

export const unmarshalCreateToolRequestSchema: z.ZodType<CreateToolRequest> = z
  .object({
    parent: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tool: z
      .lazy(() => unmarshalToolSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parent: d.parent,
    tool: d.tool,
    toolId: d.tool_id,
  }));

export const unmarshalDeleteExampleRequestSchema: z.ZodType<DeleteExampleRequest> =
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

export const unmarshalDeleteSupervisorAgentRequestSchema: z.ZodType<DeleteSupervisorAgentRequest> =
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

export const unmarshalDeleteToolRequestSchema: z.ZodType<DeleteToolRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalExampleSchema: z.ZodType<Example> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    question: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    guidelines: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    example_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    question: d.question,
    guidelines: d.guidelines,
    exampleId: d.example_id,
  }));

export const unmarshalGenieSpaceSchema: z.ZodType<GenieSpace> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalGetExampleRequestSchema: z.ZodType<GetExampleRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalGetSupervisorAgentRequestSchema: z.ZodType<GetSupervisorAgentRequest> =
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

export const unmarshalGetToolRequestSchema: z.ZodType<GetToolRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalKnowledgeAssistantSchema: z.ZodType<KnowledgeAssistant> =
  z
    .object({
      serving_endpoint_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      knowledge_assistant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      servingEndpointName: d.serving_endpoint_name,
      knowledgeAssistantId: d.knowledge_assistant_id,
    }));

export const unmarshalListExamplesRequestSchema: z.ZodType<ListExamplesRequest> =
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
    })
    .transform(d => ({
      parent: d.parent,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListExamplesResponseSchema: z.ZodType<ListExamplesResponse> =
  z
    .object({
      examples: z
        .array(z.lazy(() => unmarshalExampleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      examples: d.examples,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListSupervisorAgentsRequestSchema: z.ZodType<ListSupervisorAgentsRequest> =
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

export const unmarshalListSupervisorAgentsResponseSchema: z.ZodType<ListSupervisorAgentsResponse> =
  z
    .object({
      supervisor_agents: z
        .array(z.lazy(() => unmarshalSupervisorAgentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      supervisorAgents: d.supervisor_agents,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListToolsRequestSchema: z.ZodType<ListToolsRequest> = z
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

export const unmarshalListToolsResponseSchema: z.ZodType<ListToolsResponse> = z
  .object({
    tools: z
      .array(z.lazy(() => unmarshalToolSchema))
      .nullish()
      .transform(v => v ?? undefined),
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tools: d.tools,
    nextPageToken: d.next_page_token,
  }));

export const unmarshalSupervisorAgentSchema: z.ZodType<SupervisorAgent> = z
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
    instructions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    supervisor_agent_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    endpoint_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    experiment_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    displayName: d.display_name,
    description: d.description,
    instructions: d.instructions,
    id: d.id,
    supervisorAgentId: d.supervisor_agent_id,
    creator: d.creator,
    createTime: d.create_time,
    endpointName: d.endpoint_name,
    experimentId: d.experiment_id,
  }));

export const unmarshalToolSchema: z.ZodType<Tool> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tool_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    genie_space: z
      .lazy(() => unmarshalGenieSpaceSchema)
      .nullish()
      .transform(v => v ?? undefined),
    knowledge_assistant: z
      .lazy(() => unmarshalKnowledgeAssistantSchema)
      .nullish()
      .transform(v => v ?? undefined),
    uc_function: z
      .lazy(() => unmarshalUcFunctionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    app: z
      .lazy(() => unmarshalAppSchema)
      .nullish()
      .transform(v => v ?? undefined),
    volume: z
      .lazy(() => unmarshalVolumeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    uc_connection: z
      .lazy(() => unmarshalUcConnectionSchema)
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tool_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.genie_space,
        d.knowledge_assistant,
        d.uc_function,
        d.app,
        d.volume,
        d.uc_connection,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'Tool.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    id: d.id,
    toolType: d.tool_type,
    spec:
      d.genie_space !== undefined
        ? {$case: 'genieSpace' as const, genieSpace: d.genie_space}
        : d.knowledge_assistant !== undefined
          ? {
              $case: 'knowledgeAssistant' as const,
              knowledgeAssistant: d.knowledge_assistant,
            }
          : d.uc_function !== undefined
            ? {$case: 'ucFunction' as const, ucFunction: d.uc_function}
            : d.app !== undefined
              ? {$case: 'app' as const, app: d.app}
              : d.volume !== undefined
                ? {$case: 'volume' as const, volume: d.volume}
                : d.uc_connection !== undefined
                  ? {
                      $case: 'ucConnection' as const,
                      ucConnection: d.uc_connection,
                    }
                  : undefined,
    description: d.description,
    toolId: d.tool_id,
  }));

export const unmarshalUcConnectionSchema: z.ZodType<UcConnection> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalUcFunctionSchema: z.ZodType<UcFunction> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalUpdateExampleRequestSchema: z.ZodType<UpdateExampleRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      example: z
        .lazy(() => unmarshalExampleSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Example>(s, exampleFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      example: d.example,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateSupervisorAgentRequestSchema: z.ZodType<UpdateSupervisorAgentRequest> =
  z
    .object({
      supervisor_agent: z
        .lazy(() => unmarshalSupervisorAgentSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<SupervisorAgent>(s, supervisorAgentFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      supervisorAgent: d.supervisor_agent,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateToolRequestSchema: z.ZodType<UpdateToolRequest> = z
  .object({
    tool: z
      .lazy(() => unmarshalToolSchema)
      .nullish()
      .transform(v => v ?? undefined),
    update_mask: z
      .string()
      .transform(s => fieldMaskFromWire<Tool>(s, toolFieldMaskSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tool: d.tool,
    updateMask: d.update_mask,
  }));

export const unmarshalVolumeSchema: z.ZodType<Volume> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalAppSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalCreateExampleRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    example: z.lazy(() => marshalExampleSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    example: d.example,
  }));

export const marshalCreateSupervisorAgentRequestSchema: z.ZodType = z
  .object({
    supervisorAgent: z.lazy(() => marshalSupervisorAgentSchema).optional(),
  })
  .transform(d => ({
    supervisor_agent: d.supervisorAgent,
  }));

export const marshalCreateToolRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    tool: z.lazy(() => marshalToolSchema).optional(),
    toolId: z.string().optional(),
  })
  .transform(d => ({
    parent: d.parent,
    tool: d.tool,
    tool_id: d.toolId,
  }));

export const marshalDeleteExampleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteSupervisorAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteToolRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalExampleSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    question: z.string().optional(),
    guidelines: z.array(z.string()).optional(),
    exampleId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    question: d.question,
    guidelines: d.guidelines,
    example_id: d.exampleId,
  }));

export const marshalGenieSpaceSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetExampleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetSupervisorAgentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetToolRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalKnowledgeAssistantSchema: z.ZodType = z
  .object({
    servingEndpointName: z.string().optional(),
    knowledgeAssistantId: z.string().optional(),
  })
  .transform(d => ({
    serving_endpoint_name: d.servingEndpointName,
    knowledge_assistant_id: d.knowledgeAssistantId,
  }));

export const marshalListExamplesRequestSchema: z.ZodType = z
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

export const marshalListExamplesResponseSchema: z.ZodType = z
  .object({
    examples: z.array(z.lazy(() => marshalExampleSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    examples: d.examples,
    next_page_token: d.nextPageToken,
  }));

export const marshalListSupervisorAgentsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListSupervisorAgentsResponseSchema: z.ZodType = z
  .object({
    supervisorAgents: z
      .array(z.lazy(() => marshalSupervisorAgentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    supervisor_agents: d.supervisorAgents,
    next_page_token: d.nextPageToken,
  }));

export const marshalListToolsRequestSchema: z.ZodType = z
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

export const marshalListToolsResponseSchema: z.ZodType = z
  .object({
    tools: z.array(z.lazy(() => marshalToolSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    tools: d.tools,
    next_page_token: d.nextPageToken,
  }));

export const marshalSupervisorAgentSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    instructions: z.string().optional(),
    id: z.string().optional(),
    supervisorAgentId: z.string().optional(),
    creator: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endpointName: z.string().optional(),
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    description: d.description,
    instructions: d.instructions,
    id: d.id,
    supervisor_agent_id: d.supervisorAgentId,
    creator: d.creator,
    create_time: d.createTime,
    endpoint_name: d.endpointName,
    experiment_id: d.experimentId,
  }));

export const marshalToolSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    id: z.string().optional(),
    toolType: z.string().optional(),
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('genieSpace'),
          genieSpace: z.lazy(() => marshalGenieSpaceSchema),
        }),
        z.object({
          $case: z.literal('knowledgeAssistant'),
          knowledgeAssistant: z.lazy(() => marshalKnowledgeAssistantSchema),
        }),
        z.object({
          $case: z.literal('ucFunction'),
          ucFunction: z.lazy(() => marshalUcFunctionSchema),
        }),
        z.object({
          $case: z.literal('app'),
          app: z.lazy(() => marshalAppSchema),
        }),
        z.object({
          $case: z.literal('volume'),
          volume: z.lazy(() => marshalVolumeSchema),
        }),
        z.object({
          $case: z.literal('ucConnection'),
          ucConnection: z.lazy(() => marshalUcConnectionSchema),
        }),
      ])
      .optional(),
    description: z.string().optional(),
    toolId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    id: d.id,
    tool_type: d.toolType,
    ...(d.spec?.$case === 'genieSpace' && {genie_space: d.spec.genieSpace}),
    ...(d.spec?.$case === 'knowledgeAssistant' && {
      knowledge_assistant: d.spec.knowledgeAssistant,
    }),
    ...(d.spec?.$case === 'ucFunction' && {uc_function: d.spec.ucFunction}),
    ...(d.spec?.$case === 'app' && {app: d.spec.app}),
    ...(d.spec?.$case === 'volume' && {volume: d.spec.volume}),
    ...(d.spec?.$case === 'ucConnection' && {
      uc_connection: d.spec.ucConnection,
    }),
    description: d.description,
    tool_id: d.toolId,
  }));

export const marshalUcConnectionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalUcFunctionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalUpdateExampleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    example: z.lazy(() => marshalExampleSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    example: d.example,
    update_mask: d.updateMask,
  }));

export const marshalUpdateSupervisorAgentRequestSchema: z.ZodType = z
  .object({
    supervisorAgent: z.lazy(() => marshalSupervisorAgentSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    supervisor_agent: d.supervisorAgent,
    update_mask: d.updateMask,
  }));

export const marshalUpdateToolRequestSchema: z.ZodType = z
  .object({
    tool: z.lazy(() => marshalToolSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    tool: d.tool,
    update_mask: d.updateMask,
  }));

export const marshalVolumeSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

const appFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const exampleFieldMaskSchema: FieldMaskSchema = {
  exampleId: {wire: 'example_id'},
  guidelines: {wire: 'guidelines'},
  name: {wire: 'name'},
  question: {wire: 'question'},
};

export function exampleFieldMask(...paths: string[]): FieldMask<Example> {
  return FieldMask.build<Example>(paths, exampleFieldMaskSchema);
}

const genieSpaceFieldMaskSchema: FieldMaskSchema = {
  id: {wire: 'id'},
};

const knowledgeAssistantFieldMaskSchema: FieldMaskSchema = {
  knowledgeAssistantId: {wire: 'knowledge_assistant_id'},
  servingEndpointName: {wire: 'serving_endpoint_name'},
};

const supervisorAgentFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  endpointName: {wire: 'endpoint_name'},
  experimentId: {wire: 'experiment_id'},
  id: {wire: 'id'},
  instructions: {wire: 'instructions'},
  name: {wire: 'name'},
  supervisorAgentId: {wire: 'supervisor_agent_id'},
};

export function supervisorAgentFieldMask(
  ...paths: string[]
): FieldMask<SupervisorAgent> {
  return FieldMask.build<SupervisorAgent>(
    paths,
    supervisorAgentFieldMaskSchema
  );
}

const toolFieldMaskSchema: FieldMaskSchema = {
  app: {wire: 'app', children: () => appFieldMaskSchema},
  description: {wire: 'description'},
  genieSpace: {wire: 'genie_space', children: () => genieSpaceFieldMaskSchema},
  id: {wire: 'id'},
  knowledgeAssistant: {
    wire: 'knowledge_assistant',
    children: () => knowledgeAssistantFieldMaskSchema,
  },
  name: {wire: 'name'},
  toolId: {wire: 'tool_id'},
  toolType: {wire: 'tool_type'},
  ucConnection: {
    wire: 'uc_connection',
    children: () => ucConnectionFieldMaskSchema,
  },
  ucFunction: {wire: 'uc_function', children: () => ucFunctionFieldMaskSchema},
  volume: {wire: 'volume', children: () => volumeFieldMaskSchema},
};

export function toolFieldMask(...paths: string[]): FieldMask<Tool> {
  return FieldMask.build<Tool>(paths, toolFieldMaskSchema);
}

const ucConnectionFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const ucFunctionFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
};

const volumeFieldMaskSchema: FieldMaskSchema = {
  name: {wire: 'name'},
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

/** Converts App messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const App = {
  /** Returns the JSON of the message. */
  toJson: (message: App): string =>
    jsonBigint.stringify(marshalAppSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): App => unmarshalAppSchema.parse(parseJson(json)),
};

/** Converts CreateExampleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExampleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExampleRequest): string =>
    jsonBigint.stringify(marshalCreateExampleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExampleRequest =>
    unmarshalCreateExampleRequestSchema.parse(parseJson(json)),
};

/** Converts CreateSupervisorAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateSupervisorAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateSupervisorAgentRequest): string =>
    jsonBigint.stringify(
      marshalCreateSupervisorAgentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateSupervisorAgentRequest =>
    unmarshalCreateSupervisorAgentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateToolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateToolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateToolRequest): string =>
    jsonBigint.stringify(marshalCreateToolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateToolRequest =>
    unmarshalCreateToolRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExampleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExampleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExampleRequest): string =>
    jsonBigint.stringify(marshalDeleteExampleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExampleRequest =>
    unmarshalDeleteExampleRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteSupervisorAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteSupervisorAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteSupervisorAgentRequest): string =>
    jsonBigint.stringify(
      marshalDeleteSupervisorAgentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteSupervisorAgentRequest =>
    unmarshalDeleteSupervisorAgentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteToolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteToolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteToolRequest): string =>
    jsonBigint.stringify(marshalDeleteToolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteToolRequest =>
    unmarshalDeleteToolRequestSchema.parse(parseJson(json)),
};

/** Converts Example messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Example = {
  /** Returns the JSON of the message. */
  toJson: (message: Example): string =>
    jsonBigint.stringify(marshalExampleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Example =>
    unmarshalExampleSchema.parse(parseJson(json)),
};

/** Converts GenieSpace messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GenieSpace = {
  /** Returns the JSON of the message. */
  toJson: (message: GenieSpace): string =>
    jsonBigint.stringify(marshalGenieSpaceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GenieSpace =>
    unmarshalGenieSpaceSchema.parse(parseJson(json)),
};

/** Converts GetExampleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExampleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExampleRequest): string =>
    jsonBigint.stringify(marshalGetExampleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExampleRequest =>
    unmarshalGetExampleRequestSchema.parse(parseJson(json)),
};

/** Converts GetSupervisorAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetSupervisorAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetSupervisorAgentRequest): string =>
    jsonBigint.stringify(marshalGetSupervisorAgentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetSupervisorAgentRequest =>
    unmarshalGetSupervisorAgentRequestSchema.parse(parseJson(json)),
};

/** Converts GetToolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetToolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetToolRequest): string =>
    jsonBigint.stringify(marshalGetToolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetToolRequest =>
    unmarshalGetToolRequestSchema.parse(parseJson(json)),
};

/** Converts KnowledgeAssistant messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KnowledgeAssistant = {
  /** Returns the JSON of the message. */
  toJson: (message: KnowledgeAssistant): string =>
    jsonBigint.stringify(marshalKnowledgeAssistantSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KnowledgeAssistant =>
    unmarshalKnowledgeAssistantSchema.parse(parseJson(json)),
};

/** Converts ListExamplesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExamplesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExamplesRequest): string =>
    jsonBigint.stringify(marshalListExamplesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExamplesRequest =>
    unmarshalListExamplesRequestSchema.parse(parseJson(json)),
};

/** Converts ListExamplesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExamplesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExamplesResponse): string =>
    jsonBigint.stringify(marshalListExamplesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExamplesResponse =>
    unmarshalListExamplesResponseSchema.parse(parseJson(json)),
};

/** Converts ListSupervisorAgentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSupervisorAgentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSupervisorAgentsRequest): string =>
    jsonBigint.stringify(
      marshalListSupervisorAgentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSupervisorAgentsRequest =>
    unmarshalListSupervisorAgentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListSupervisorAgentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListSupervisorAgentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListSupervisorAgentsResponse): string =>
    jsonBigint.stringify(
      marshalListSupervisorAgentsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListSupervisorAgentsResponse =>
    unmarshalListSupervisorAgentsResponseSchema.parse(parseJson(json)),
};

/** Converts ListToolsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListToolsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListToolsRequest): string =>
    jsonBigint.stringify(marshalListToolsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListToolsRequest =>
    unmarshalListToolsRequestSchema.parse(parseJson(json)),
};

/** Converts ListToolsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListToolsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListToolsResponse): string =>
    jsonBigint.stringify(marshalListToolsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListToolsResponse =>
    unmarshalListToolsResponseSchema.parse(parseJson(json)),
};

/** Converts SupervisorAgent messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SupervisorAgent = {
  /** Returns the JSON of the message. */
  toJson: (message: SupervisorAgent): string =>
    jsonBigint.stringify(marshalSupervisorAgentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SupervisorAgent =>
    unmarshalSupervisorAgentSchema.parse(parseJson(json)),
};

/** Converts Tool messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Tool = {
  /** Returns the JSON of the message. */
  toJson: (message: Tool): string =>
    jsonBigint.stringify(marshalToolSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Tool => unmarshalToolSchema.parse(parseJson(json)),
};

/** Converts UcConnection messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UcConnection = {
  /** Returns the JSON of the message. */
  toJson: (message: UcConnection): string =>
    jsonBigint.stringify(marshalUcConnectionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UcConnection =>
    unmarshalUcConnectionSchema.parse(parseJson(json)),
};

/** Converts UcFunction messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UcFunction = {
  /** Returns the JSON of the message. */
  toJson: (message: UcFunction): string =>
    jsonBigint.stringify(marshalUcFunctionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UcFunction =>
    unmarshalUcFunctionSchema.parse(parseJson(json)),
};

/** Converts UpdateExampleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExampleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExampleRequest): string =>
    jsonBigint.stringify(marshalUpdateExampleRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExampleRequest =>
    unmarshalUpdateExampleRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateSupervisorAgentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateSupervisorAgentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateSupervisorAgentRequest): string =>
    jsonBigint.stringify(
      marshalUpdateSupervisorAgentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateSupervisorAgentRequest =>
    unmarshalUpdateSupervisorAgentRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateToolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateToolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateToolRequest): string =>
    jsonBigint.stringify(marshalUpdateToolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateToolRequest =>
    unmarshalUpdateToolRequestSchema.parse(parseJson(json)),
};

/** Converts Volume messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Volume = {
  /** Returns the JSON of the message. */
  toJson: (message: Volume): string =>
    jsonBigint.stringify(marshalVolumeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Volume =>
    unmarshalVolumeSchema.parse(parseJson(json)),
};
