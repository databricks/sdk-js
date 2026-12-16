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
export const KnowledgeAssistant_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  CREATING: 'CREATING',
  ACTIVE: 'ACTIVE',
  FAILED: 'FAILED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type KnowledgeAssistant_State =
  | (typeof KnowledgeAssistant_State)[keyof typeof KnowledgeAssistant_State]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const KnowledgeSource_State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  UPDATING: 'UPDATING',
  UPDATED: 'UPDATED',
  FAILED_UPDATE: 'FAILED_UPDATE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type KnowledgeSource_State =
  | (typeof KnowledgeSource_State)[keyof typeof KnowledgeSource_State]
  | (string & {});

/** Create an example. */
export interface CreateExampleRequest {
  /**
   * Parent resource where this example will be created.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  parent?: string | undefined;
  /** The example to create under the parent Knowledge Assistant. */
  example?: Example | undefined;
}

export interface CreateKnowledgeAssistantRequest {
  /** The Knowledge Assistant to create. */
  knowledgeAssistant?: KnowledgeAssistant | undefined;
}

export interface CreateKnowledgeSourceRequest {
  /**
   * Parent resource where this source will be created.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  parent?: string | undefined;
  knowledgeSource?: KnowledgeSource | undefined;
}

/** Delete an example. */
export interface DeleteExampleRequest {
  /**
   * The resource name of the example to delete.
   * Format: knowledge-assistants/{knowledge_assistant_id}/examples/{example_id}
   */
  name?: string | undefined;
}

/** A request to delete a Knowledge Assistant. */
export interface DeleteKnowledgeAssistantRequest {
  /**
   * The resource name of the knowledge assistant to be deleted.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  name?: string | undefined;
}

export interface DeleteKnowledgeSourceRequest {
  /**
   * The resource name of the Knowledge Source to delete.
   * Format: knowledge-assistants/{knowledge_assistant_id}/knowledge-sources/{knowledge_source_id}
   */
  name?: string | undefined;
}

/**
 * An example associated with a Knowledge Assistant.
 * An example is a sample question with guidelines for answering it. The assistant uses its
 * examples to steer how it answers matching questions.
 */
export interface Example {
  /**
   * The resource name of the example.
   * Format: knowledge-assistants/{knowledge_assistant_id}/examples/{example_id}
   * The server assigns the name when the example is created.
   */
  name?: string | undefined;
  /** The sample question the example teaches the assistant to answer. */
  question?: string | undefined;
  /**
   * Guidelines for answering the question. Guidelines are optional: an example can be
   * created with just a question.
   */
  guidelines?: string[] | undefined;
  /** The universally unique identifier (UUID) of the example. It is the last segment of `name`. */
  exampleId?: string | undefined;
  /** Timestamp when this example was created. */
  createTime?: Temporal.Instant | undefined;
  /** Timestamp when this example was last updated. */
  updateTime?: Temporal.Instant | undefined;
}

/** FileTableSpec specifies a file table source configuration. */
export interface FileTableSpec {
  /** Full UC name of the table, in the format of {CATALOG}.{SCHEMA}.{TABLE_NAME}. */
  tableName?: string | undefined;
  /** The name of the column containing BINARY file content to be indexed. */
  fileCol?: string | undefined;
}

/** FilesSpec specifies a files source configuration. */
export interface FilesSpec {
  /** A UC volume path that includes a list of files. */
  path?: string | undefined;
}

/** Get an example. */
export interface GetExampleRequest {
  /**
   * The resource name of the example.
   * Format: knowledge-assistants/{knowledge_assistant_id}/examples/{example_id}
   */
  name?: string | undefined;
}

/** A request to retrieve a Knowledge Assistant. */
export interface GetKnowledgeAssistantRequest {
  /**
   * The resource name of the knowledge assistant.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  name?: string | undefined;
}

export interface GetKnowledgeSourceRequest {
  /**
   * The resource name of the Knowledge Source.
   * Format: knowledge-assistants/{knowledge_assistant_id}/knowledge-sources/{knowledge_source_id}
   */
  name?: string | undefined;
}

/** IndexSpec specifies a vector search index source configuration. */
export interface IndexSpec {
  /** Full UC name of the vector search index, in the format of {CATALOG}.{SCHEMA}.{INDEX_NAME}. */
  indexName?: string | undefined;
  /** The column that includes the document text for retrieval. */
  textCol?: string | undefined;
  /** The column that specifies a link or reference to where the information came from. */
  docUriCol?: string | undefined;
}

/**
 * Entity message that represents a knowledge assistant.
 * Note: REQUIRED annotations below represent create-time requirements.
 * For updates, required fields are determined by the update mask.
 */
export interface KnowledgeAssistant {
  /**
   * The resource name of the Knowledge Assistant.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  name?: string | undefined;
  /** State of the Knowledge Assistant. Not returned in List responses. */
  state?: KnowledgeAssistant_State | undefined;
  /** Deprecated: use knowledge_assistant_id instead. */
  id?: string | undefined;
  /**
   * The display name of the Knowledge Assistant, unique at workspace level.
   * Required when creating a Knowledge Assistant.
   * When updating a Knowledge Assistant, optional unless included in
   * update_mask.
   */
  displayName?: string | undefined;
  /**
   * Description of what this agent can do (user-facing).
   * Required when creating a Knowledge Assistant.
   * When updating a Knowledge Assistant, optional unless included in
   * update_mask.
   */
  description?: string | undefined;
  /**
   * Additional global instructions on how the agent should generate answers.
   * Optional on create and update.
   * When updating a Knowledge Assistant, include this field in update_mask to
   * modify it.
   */
  instructions?: string | undefined;
  /** The creator of the Knowledge Assistant. */
  creator?: string | undefined;
  /** Creation timestamp. */
  createTime?: Temporal.Instant | undefined;
  /** The name of the knowledge assistant agent endpoint. */
  endpointName?: string | undefined;
  /** The MLflow experiment ID. */
  experimentId?: string | undefined;
  /** Error details when the Knowledge Assistant is in FAILED state. */
  errorInfo?: string | undefined;
}

/**
 * A source of knowledge that a Knowledge Assistant uses to answer questions.
 * The supported source types are a Vector Search index, a Unity Catalog volume path
 * containing files, and a Unity Catalog table containing file content.
 * The REQUIRED annotations on the fields describe create-time requirements; for updates,
 * the fields listed in update_mask determine what changes.
 */
export interface KnowledgeSource {
  /**
   * Full resource name:
   * knowledge-assistants/{knowledge_assistant_id}/knowledge-sources/{knowledge_source_id}
   */
  name?: string | undefined;
  /**
   * Human-readable display name of the knowledge source.
   * Required when creating a Knowledge Source.
   * When updating a Knowledge Source, optional unless included in update_mask.
   */
  displayName?: string | undefined;
  /**
   * Description of the knowledge source.
   * Required when creating a Knowledge Source.
   * When updating a Knowledge Source, optional unless included in update_mask.
   */
  description?: string | undefined;
  /**
   * The type of the source: "index", "files", or "file_table".
   * It must match the spec field that is set in the same request.
   * Required when creating a Knowledge Source.
   * When updating a Knowledge Source, this field is ignored.
   */
  sourceType?: string | undefined;
  /** Specification for the knowledge source type. */
  spec?:
    | {
        $case: 'index';
        /** Specification for a Vector Search index source. */
        index: IndexSpec;
      }
    | {
        $case: 'files';
        /** Specification for a Unity Catalog volume path that contains files. */
        files: FilesSpec;
      }
    | {
        $case: 'fileTable';
        /** Specification for a Unity Catalog table that contains file content. */
        fileTable: FileTableSpec;
      }
    | undefined;
  /**
   * The ingestion state of the knowledge source.
   * The server sets this field as it ingests the source's content.
   */
  state?: KnowledgeSource_State | undefined;
  /** The ID of the knowledge source. It is the last segment of `name`. */
  id?: string | undefined;
  /**
   * The ingestion cutoff: the timestamp through which content in this knowledge source has
   * been ingested. The server sets this field as ingestion progresses; it is not the time
   * the source was created.
   */
  knowledgeCutoffTime?: Temporal.Instant | undefined;
  /** Timestamp when this knowledge source was created. */
  createTime?: Temporal.Instant | undefined;
}

/** List examples. */
export interface ListExamplesRequest {
  /**
   * Parent resource to list from.
   * Format: knowledge-assistants/{knowledge_assistant_id}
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

/** A list of Knowledge Assistant examples. */
export interface ListExamplesResponse {
  examples?: Example[] | undefined;
  nextPageToken?: string | undefined;
}

/** A request to list Knowledge Assistants. */
export interface ListKnowledgeAssistantsRequest {
  /**
   * The maximum number of knowledge assistants to return.
   * If unspecified, at most 100 knowledge assistants will be returned.
   * The maximum value is 100; values above 100 will be coerced to 100.
   */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListKnowledgeAssistants` call.
   * Provide this to retrieve the subsequent page.
   * If unspecified, the first page will be returned.
   */
  pageToken?: string | undefined;
}

/** A list of Knowledge Assistants. */
export interface ListKnowledgeAssistantsResponse {
  knowledgeAssistants?: KnowledgeAssistant[] | undefined;
  /**
   * A token that can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

export interface ListKnowledgeSourcesRequest {
  /**
   * Parent resource to list from.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  parent?: string | undefined;
  /**
   * The maximum number of knowledge sources to return.
   * If unspecified, at most 100 knowledge sources will be returned.
   * The maximum value is 100; values above 100 will be coerced to 100.
   */
  pageSize?: number | undefined;
  /**
   * A page token, received from a previous `ListKnowledgeSources` call.
   * Provide this to retrieve the subsequent page.
   * If unspecified, the first page will be returned.
   */
  pageToken?: string | undefined;
}

export interface ListKnowledgeSourcesResponse {
  knowledgeSources?: KnowledgeSource[] | undefined;
  /**
   * A token that can be sent as `page_token` to retrieve the next page.
   * If this field is omitted, there are no subsequent pages.
   */
  nextPageToken?: string | undefined;
}

export interface SyncKnowledgeSourcesRequest {
  /**
   * The resource name of the Knowledge Assistant.
   * Format: knowledge-assistants/{knowledge_assistant_id}
   */
  name?: string | undefined;
}

/** Update an example. */
export interface UpdateExampleRequest {
  /**
   * The resource name of the example to update.
   * Format: knowledge-assistants/{knowledge_assistant_id}/examples/{example_id}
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

export interface UpdateKnowledgeAssistantRequest {
  /**
   * The Knowledge Assistant update payload.
   * Only fields listed in update_mask are updated.
   * REQUIRED annotations on Knowledge Assistant fields describe create-time
   * requirements and do not mean all those fields are required for update.
   */
  knowledgeAssistant?: KnowledgeAssistant | undefined;
  /**
   * Comma-delimited list of fields to update on the Knowledge Assistant.
   * Allowed values: `display_name`, `description`, `instructions`.
   * Examples:
   * - `display_name`
   * - `description,instructions`
   */
  updateMask?: FieldMask<KnowledgeAssistant> | undefined;
}

export interface UpdateKnowledgeSourceRequest {
  /**
   * The resource name of the Knowledge Source to update.
   * Format: knowledge-assistants/{knowledge_assistant_id}/knowledge-sources/{knowledge_source_id}
   */
  name?: string | undefined;
  /**
   * The Knowledge Source update payload.
   * Only fields listed in update_mask are updated.
   * REQUIRED annotations on Knowledge Source fields describe create-time
   * requirements and do not mean all those fields are required for update.
   */
  knowledgeSource?: KnowledgeSource | undefined;
  /**
   * Comma-delimited list of fields to update on the Knowledge Source.
   * Allowed values: `display_name`, `description`.
   * Examples:
   * - `display_name`
   * - `display_name,description`
   */
  updateMask?: FieldMask<KnowledgeSource> | undefined;
}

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

export const unmarshalCreateKnowledgeAssistantRequestSchema: z.ZodType<CreateKnowledgeAssistantRequest> =
  z
    .object({
      knowledge_assistant: z
        .lazy(() => unmarshalKnowledgeAssistantSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      knowledgeAssistant: d.knowledge_assistant,
    }));

export const unmarshalCreateKnowledgeSourceRequestSchema: z.ZodType<CreateKnowledgeSourceRequest> =
  z
    .object({
      parent: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      knowledge_source: z
        .lazy(() => unmarshalKnowledgeSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      parent: d.parent,
      knowledgeSource: d.knowledge_source,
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

export const unmarshalDeleteKnowledgeAssistantRequestSchema: z.ZodType<DeleteKnowledgeAssistantRequest> =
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

export const unmarshalDeleteKnowledgeSourceRequestSchema: z.ZodType<DeleteKnowledgeSourceRequest> =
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
    question: d.question,
    guidelines: d.guidelines,
    exampleId: d.example_id,
    createTime: d.create_time,
    updateTime: d.update_time,
  }));

export const unmarshalFileTableSpecSchema: z.ZodType<FileTableSpec> = z
  .object({
    table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_col: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tableName: d.table_name,
    fileCol: d.file_col,
  }));

export const unmarshalFilesSpecSchema: z.ZodType<FilesSpec> = z
  .object({
    path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    path: d.path,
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

export const unmarshalGetKnowledgeAssistantRequestSchema: z.ZodType<GetKnowledgeAssistantRequest> =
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

export const unmarshalGetKnowledgeSourceRequestSchema: z.ZodType<GetKnowledgeSourceRequest> =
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

export const unmarshalIndexSpecSchema: z.ZodType<IndexSpec> = z
  .object({
    index_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    text_col: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    doc_uri_col: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    indexName: d.index_name,
    textCol: d.text_col,
    docUriCol: d.doc_uri_col,
  }));

export const unmarshalKnowledgeAssistantSchema: z.ZodType<KnowledgeAssistant> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      id: z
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
      error_info: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      state: d.state,
      id: d.id,
      displayName: d.display_name,
      description: d.description,
      instructions: d.instructions,
      creator: d.creator,
      createTime: d.create_time,
      endpointName: d.endpoint_name,
      experimentId: d.experiment_id,
      errorInfo: d.error_info,
    }));

export const unmarshalKnowledgeSourceSchema: z.ZodType<KnowledgeSource> = z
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
    source_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    index: z
      .lazy(() => unmarshalIndexSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    files: z
      .lazy(() => unmarshalFilesSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    file_table: z
      .lazy(() => unmarshalFileTableSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    knowledge_cutoff_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.index, d.files, d.file_table].filter(v => v !== undefined).length <= 1,
    {message: 'KnowledgeSource.Spec: multiple oneof members set'}
  )
  .transform(d => ({
    name: d.name,
    displayName: d.display_name,
    description: d.description,
    sourceType: d.source_type,
    spec:
      d.index !== undefined
        ? {$case: 'index' as const, index: d.index}
        : d.files !== undefined
          ? {$case: 'files' as const, files: d.files}
          : d.file_table !== undefined
            ? {$case: 'fileTable' as const, fileTable: d.file_table}
            : undefined,
    state: d.state,
    id: d.id,
    knowledgeCutoffTime: d.knowledge_cutoff_time,
    createTime: d.create_time,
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

export const unmarshalListKnowledgeAssistantsRequestSchema: z.ZodType<ListKnowledgeAssistantsRequest> =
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

export const unmarshalListKnowledgeAssistantsResponseSchema: z.ZodType<ListKnowledgeAssistantsResponse> =
  z
    .object({
      knowledge_assistants: z
        .array(z.lazy(() => unmarshalKnowledgeAssistantSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      knowledgeAssistants: d.knowledge_assistants,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListKnowledgeSourcesRequestSchema: z.ZodType<ListKnowledgeSourcesRequest> =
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

export const unmarshalListKnowledgeSourcesResponseSchema: z.ZodType<ListKnowledgeSourcesResponse> =
  z
    .object({
      knowledge_sources: z
        .array(z.lazy(() => unmarshalKnowledgeSourceSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      knowledgeSources: d.knowledge_sources,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSyncKnowledgeSourcesRequestSchema: z.ZodType<SyncKnowledgeSourcesRequest> =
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

export const unmarshalUpdateKnowledgeAssistantRequestSchema: z.ZodType<UpdateKnowledgeAssistantRequest> =
  z
    .object({
      knowledge_assistant: z
        .lazy(() => unmarshalKnowledgeAssistantSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<KnowledgeAssistant>(
            s,
            knowledgeAssistantFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      knowledgeAssistant: d.knowledge_assistant,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateKnowledgeSourceRequestSchema: z.ZodType<UpdateKnowledgeSourceRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      knowledge_source: z
        .lazy(() => unmarshalKnowledgeSourceSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<KnowledgeSource>(s, knowledgeSourceFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      knowledgeSource: d.knowledge_source,
      updateMask: d.update_mask,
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

export const marshalCreateKnowledgeAssistantRequestSchema: z.ZodType = z
  .object({
    knowledgeAssistant: z
      .lazy(() => marshalKnowledgeAssistantSchema)
      .optional(),
  })
  .transform(d => ({
    knowledge_assistant: d.knowledgeAssistant,
  }));

export const marshalCreateKnowledgeSourceRequestSchema: z.ZodType = z
  .object({
    parent: z.string().optional(),
    knowledgeSource: z.lazy(() => marshalKnowledgeSourceSchema).optional(),
  })
  .transform(d => ({
    parent: d.parent,
    knowledge_source: d.knowledgeSource,
  }));

export const marshalDeleteExampleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteKnowledgeAssistantRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteKnowledgeSourceRequestSchema: z.ZodType = z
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
    question: d.question,
    guidelines: d.guidelines,
    example_id: d.exampleId,
    create_time: d.createTime,
    update_time: d.updateTime,
  }));

export const marshalFileTableSpecSchema: z.ZodType = z
  .object({
    tableName: z.string().optional(),
    fileCol: z.string().optional(),
  })
  .transform(d => ({
    table_name: d.tableName,
    file_col: d.fileCol,
  }));

export const marshalFilesSpecSchema: z.ZodType = z
  .object({
    path: z.string().optional(),
  })
  .transform(d => ({
    path: d.path,
  }));

export const marshalGetExampleRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetKnowledgeAssistantRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetKnowledgeSourceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalIndexSpecSchema: z.ZodType = z
  .object({
    indexName: z.string().optional(),
    textCol: z.string().optional(),
    docUriCol: z.string().optional(),
  })
  .transform(d => ({
    index_name: d.indexName,
    text_col: d.textCol,
    doc_uri_col: d.docUriCol,
  }));

export const marshalKnowledgeAssistantSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    state: z.string().optional(),
    id: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    instructions: z.string().optional(),
    creator: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    endpointName: z.string().optional(),
    experimentId: z.string().optional(),
    errorInfo: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    state: d.state,
    id: d.id,
    display_name: d.displayName,
    description: d.description,
    instructions: d.instructions,
    creator: d.creator,
    create_time: d.createTime,
    endpoint_name: d.endpointName,
    experiment_id: d.experimentId,
    error_info: d.errorInfo,
  }));

export const marshalKnowledgeSourceSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    displayName: z.string().optional(),
    description: z.string().optional(),
    sourceType: z.string().optional(),
    spec: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('index'),
          index: z.lazy(() => marshalIndexSpecSchema),
        }),
        z.object({
          $case: z.literal('files'),
          files: z.lazy(() => marshalFilesSpecSchema),
        }),
        z.object({
          $case: z.literal('fileTable'),
          fileTable: z.lazy(() => marshalFileTableSpecSchema),
        }),
      ])
      .optional(),
    state: z.string().optional(),
    id: z.string().optional(),
    knowledgeCutoffTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    display_name: d.displayName,
    description: d.description,
    source_type: d.sourceType,
    ...(d.spec?.$case === 'index' && {index: d.spec.index}),
    ...(d.spec?.$case === 'files' && {files: d.spec.files}),
    ...(d.spec?.$case === 'fileTable' && {file_table: d.spec.fileTable}),
    state: d.state,
    id: d.id,
    knowledge_cutoff_time: d.knowledgeCutoffTime,
    create_time: d.createTime,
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

export const marshalListKnowledgeAssistantsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListKnowledgeAssistantsResponseSchema: z.ZodType = z
  .object({
    knowledgeAssistants: z
      .array(z.lazy(() => marshalKnowledgeAssistantSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    knowledge_assistants: d.knowledgeAssistants,
    next_page_token: d.nextPageToken,
  }));

export const marshalListKnowledgeSourcesRequestSchema: z.ZodType = z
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

export const marshalListKnowledgeSourcesResponseSchema: z.ZodType = z
  .object({
    knowledgeSources: z
      .array(z.lazy(() => marshalKnowledgeSourceSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    knowledge_sources: d.knowledgeSources,
    next_page_token: d.nextPageToken,
  }));

export const marshalSyncKnowledgeSourcesRequestSchema: z.ZodType = z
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

export const marshalUpdateKnowledgeAssistantRequestSchema: z.ZodType = z
  .object({
    knowledgeAssistant: z
      .lazy(() => marshalKnowledgeAssistantSchema)
      .optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    knowledge_assistant: d.knowledgeAssistant,
    update_mask: d.updateMask,
  }));

export const marshalUpdateKnowledgeSourceRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    knowledgeSource: z.lazy(() => marshalKnowledgeSourceSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    knowledge_source: d.knowledgeSource,
    update_mask: d.updateMask,
  }));

const exampleFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  exampleId: {wire: 'example_id'},
  guidelines: {wire: 'guidelines'},
  name: {wire: 'name'},
  question: {wire: 'question'},
  updateTime: {wire: 'update_time'},
};

export function exampleFieldMask(...paths: string[]): FieldMask<Example> {
  return FieldMask.build<Example>(paths, exampleFieldMaskSchema);
}

const fileTableSpecFieldMaskSchema: FieldMaskSchema = {
  fileCol: {wire: 'file_col'},
  tableName: {wire: 'table_name'},
};

const filesSpecFieldMaskSchema: FieldMaskSchema = {
  path: {wire: 'path'},
};

const indexSpecFieldMaskSchema: FieldMaskSchema = {
  docUriCol: {wire: 'doc_uri_col'},
  indexName: {wire: 'index_name'},
  textCol: {wire: 'text_col'},
};

const knowledgeAssistantFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  creator: {wire: 'creator'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  endpointName: {wire: 'endpoint_name'},
  errorInfo: {wire: 'error_info'},
  experimentId: {wire: 'experiment_id'},
  id: {wire: 'id'},
  instructions: {wire: 'instructions'},
  name: {wire: 'name'},
  state: {wire: 'state'},
};

export function knowledgeAssistantFieldMask(
  ...paths: string[]
): FieldMask<KnowledgeAssistant> {
  return FieldMask.build<KnowledgeAssistant>(
    paths,
    knowledgeAssistantFieldMaskSchema
  );
}

const knowledgeSourceFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  description: {wire: 'description'},
  displayName: {wire: 'display_name'},
  fileTable: {wire: 'file_table', children: () => fileTableSpecFieldMaskSchema},
  files: {wire: 'files', children: () => filesSpecFieldMaskSchema},
  id: {wire: 'id'},
  index: {wire: 'index', children: () => indexSpecFieldMaskSchema},
  knowledgeCutoffTime: {wire: 'knowledge_cutoff_time'},
  name: {wire: 'name'},
  sourceType: {wire: 'source_type'},
  state: {wire: 'state'},
};

export function knowledgeSourceFieldMask(
  ...paths: string[]
): FieldMask<KnowledgeSource> {
  return FieldMask.build<KnowledgeSource>(
    paths,
    knowledgeSourceFieldMaskSchema
  );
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

/** Converts CreateKnowledgeAssistantRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateKnowledgeAssistantRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateKnowledgeAssistantRequest): string =>
    jsonBigint.stringify(
      marshalCreateKnowledgeAssistantRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateKnowledgeAssistantRequest =>
    unmarshalCreateKnowledgeAssistantRequestSchema.parse(parseJson(json)),
};

/** Converts CreateKnowledgeSourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateKnowledgeSourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateKnowledgeSourceRequest): string =>
    jsonBigint.stringify(
      marshalCreateKnowledgeSourceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateKnowledgeSourceRequest =>
    unmarshalCreateKnowledgeSourceRequestSchema.parse(parseJson(json)),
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

/** Converts DeleteKnowledgeAssistantRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteKnowledgeAssistantRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteKnowledgeAssistantRequest): string =>
    jsonBigint.stringify(
      marshalDeleteKnowledgeAssistantRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteKnowledgeAssistantRequest =>
    unmarshalDeleteKnowledgeAssistantRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteKnowledgeSourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteKnowledgeSourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteKnowledgeSourceRequest): string =>
    jsonBigint.stringify(
      marshalDeleteKnowledgeSourceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteKnowledgeSourceRequest =>
    unmarshalDeleteKnowledgeSourceRequestSchema.parse(parseJson(json)),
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

/** Converts FileTableSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileTableSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: FileTableSpec): string =>
    jsonBigint.stringify(marshalFileTableSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileTableSpec =>
    unmarshalFileTableSpecSchema.parse(parseJson(json)),
};

/** Converts FilesSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FilesSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: FilesSpec): string =>
    jsonBigint.stringify(marshalFilesSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FilesSpec =>
    unmarshalFilesSpecSchema.parse(parseJson(json)),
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

/** Converts GetKnowledgeAssistantRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetKnowledgeAssistantRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetKnowledgeAssistantRequest): string =>
    jsonBigint.stringify(
      marshalGetKnowledgeAssistantRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetKnowledgeAssistantRequest =>
    unmarshalGetKnowledgeAssistantRequestSchema.parse(parseJson(json)),
};

/** Converts GetKnowledgeSourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetKnowledgeSourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetKnowledgeSourceRequest): string =>
    jsonBigint.stringify(marshalGetKnowledgeSourceRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetKnowledgeSourceRequest =>
    unmarshalGetKnowledgeSourceRequestSchema.parse(parseJson(json)),
};

/** Converts IndexSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const IndexSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: IndexSpec): string =>
    jsonBigint.stringify(marshalIndexSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): IndexSpec =>
    unmarshalIndexSpecSchema.parse(parseJson(json)),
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

/** Converts KnowledgeSource messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KnowledgeSource = {
  /** Returns the JSON of the message. */
  toJson: (message: KnowledgeSource): string =>
    jsonBigint.stringify(marshalKnowledgeSourceSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KnowledgeSource =>
    unmarshalKnowledgeSourceSchema.parse(parseJson(json)),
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

/** Converts ListKnowledgeAssistantsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKnowledgeAssistantsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKnowledgeAssistantsRequest): string =>
    jsonBigint.stringify(
      marshalListKnowledgeAssistantsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKnowledgeAssistantsRequest =>
    unmarshalListKnowledgeAssistantsRequestSchema.parse(parseJson(json)),
};

/** Converts ListKnowledgeAssistantsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKnowledgeAssistantsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKnowledgeAssistantsResponse): string =>
    jsonBigint.stringify(
      marshalListKnowledgeAssistantsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKnowledgeAssistantsResponse =>
    unmarshalListKnowledgeAssistantsResponseSchema.parse(parseJson(json)),
};

/** Converts ListKnowledgeSourcesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKnowledgeSourcesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKnowledgeSourcesRequest): string =>
    jsonBigint.stringify(
      marshalListKnowledgeSourcesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKnowledgeSourcesRequest =>
    unmarshalListKnowledgeSourcesRequestSchema.parse(parseJson(json)),
};

/** Converts ListKnowledgeSourcesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListKnowledgeSourcesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListKnowledgeSourcesResponse): string =>
    jsonBigint.stringify(
      marshalListKnowledgeSourcesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListKnowledgeSourcesResponse =>
    unmarshalListKnowledgeSourcesResponseSchema.parse(parseJson(json)),
};

/** Converts SyncKnowledgeSourcesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SyncKnowledgeSourcesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SyncKnowledgeSourcesRequest): string =>
    jsonBigint.stringify(
      marshalSyncKnowledgeSourcesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SyncKnowledgeSourcesRequest =>
    unmarshalSyncKnowledgeSourcesRequestSchema.parse(parseJson(json)),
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

/** Converts UpdateKnowledgeAssistantRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateKnowledgeAssistantRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateKnowledgeAssistantRequest): string =>
    jsonBigint.stringify(
      marshalUpdateKnowledgeAssistantRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateKnowledgeAssistantRequest =>
    unmarshalUpdateKnowledgeAssistantRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateKnowledgeSourceRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateKnowledgeSourceRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateKnowledgeSourceRequest): string =>
    jsonBigint.stringify(
      marshalUpdateKnowledgeSourceRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateKnowledgeSourceRequest =>
    unmarshalUpdateKnowledgeSourceRequestSchema.parse(parseJson(json)),
};
