// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
import type {JsonValue, JsonObject} from '@databricks/sdk-core/wkt';
import JSONBig from 'json-bigint';
import {z} from 'zod';

// parseJson reads an integer beyond 2^53 as a bigint, which a JSON number holds as a double.
const jsonValueSchema: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([
    z.null(),
    z.number(),
    z.bigint().transform(v => Number(v)),
    z.string(),
    z.boolean(),
    z.record(z.string(), jsonValueSchema),
    z.array(jsonValueSchema),
  ])
);
const jsonObjectSchema: z.ZodType<JsonObject> = z.record(
  z.string(),
  jsonValueSchema
);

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

/** The status of a batch. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const BatchStatus = {
  /** Not used. The service does not return this value. */
  BATCH_STATUS_UNSPECIFIED: 'BATCH_STATUS_UNSPECIFIED',
  /** The batch is waiting to start. No requests have run yet. */
  PENDING: 'PENDING',
  /** The batch is being processed. `request_counts` and `percent_complete` show request progress. */
  IN_PROGRESS: 'IN_PROGRESS',
  /** The batch finished and the output file is at `output_ref`. A completed batch can include requests that failed: each one has an `error` line in the output file and is counted in `request_counts.failed`. */
  COMPLETED: 'COMPLETED',
  /** The batch is being cancelled. */
  CANCELLING: 'CANCELLING',
  /** The batch was cancelled. If it had started, the output file has the results of the requests that finished, and an `error` line for each one that did not. */
  CANCELLED: 'CANCELLED',
  /** The batch failed. `output_ref` is not set. */
  FAILED: 'FAILED',
} as const;
export type BatchStatus =
  | (typeof BatchStatus)[keyof typeof BatchStatus]
  | (string & {});

/** ai_classify */
export interface AiClassifyOptions {
  /** Natural-language guidance that steers how the text is classified (up to 20,000 characters). */
  instructions?: string | undefined;
  /** The function version to invoke. Defaults to the latest version. Supported versions: ["2.1"]. */
  version?: string | undefined;
  /** When true, allows more than one label to be returned per input. */
  multilabel?: boolean | undefined;
  /** When true, includes a per-label confidence score in the response. */
  enableConfidenceScores?: boolean | undefined;
  /** When true, includes a rationale explaining each classification in the response. */
  enableRationales?: boolean | undefined;
}

export interface AiClassifyRequest {
  /** The content to classify. It accepts a plain string or the response object of [ai_parse_document](:method:AiFunctions/AiParseDocument). */
  content?: JsonValue | undefined;
  /** The label set to classify as. Either a JSON array of label strings (e.g. ["spam", "not_spam"]), or a JSON object mapping each label to a description (e.g. {"spam": "unsolicited bulk message", "not_spam": "a legitimate message"}). Accepts 2 to 5000 labels, each 1 to 100 characters. When multilabel is true, a single label is also accepted. */
  labels?: JsonValue | undefined;
  /** Function options. Omitted fields fall back to their documented defaults. */
  options?: AiClassifyOptions | undefined;
}

export interface AiClassifyResponse {
  /** The function result as a JSON value. An array of per-label objects: one element in single-label mode (the default), or multiple elements when `multilabel` is true. When `enable_confidence_scores` and `enable_rationales` are true, `confidence_score` and `rationale` are included in each response value, respectively. */
  response?: JsonValue | undefined;
  /** Additional metadata returned by AI Classify. */
  metadata?: AiClassifyResponseMetadata | undefined;
}

export interface AiClassifyResponseMetadata {
  /** The resolved function version. */
  version?: string | undefined;
}

/** ai_decide */
export interface AiDecideOptions {
  /** Set to `"2.0"`. If unset, the deprecated version 1.0 is used during the [migration period](/api/ai-functions/v1#aidecide). */
  version?: string | undefined;
}

export interface AiDecideRequest {
  /**
   * A nonempty array of typed content objects shared by all questions. Set `options.version` to `"2.0"` to use this format. Each content object accepts only `type` and the content field listed below; other fields are rejected. Text and JSON content plus questions must fit within 32 KiB as compact UTF-8 JSON, excluding image parts.
   *
   * | type | Content field | Value |
   * | --- | --- | --- |
   * | `text` | `text` | A nonblank string. |
   * | `json` | `data` | A JSON object or array. |
   * | `image` | `image_url` | An inline base64 PNG or JPEG data URL: `data:image/png;base64,<base64-encoded image bytes>` or `data:image/jpeg;base64,<base64-encoded image bytes>`. HTTP URLs and file paths are not supported. Each image must be at most 4 MiB after base64 decoding, with a resolution up to 1,568 × 1,568 pixels (or an equivalent pixel count). A request supports up to five images. Images are only supported in [select regions](https://docs.databricks.com/aws/en/resources/feature-region-support#ai-function-availability). |
   */
  state?: JsonValue | undefined;
  /**
   * A JSON object mapping up to 256 question IDs to their definitions. Each ID must be nonblank; its answer is returned with the same ID in `response.answers`.
   *
   * Each definition is an object with the required fields `type` and `instructions`. The `criteria` field is optional for the type `noul` but is required for the types `choice` and `score`.
   *
   * In AI Decide v2, `instructions` and each criteria description must be nonblank strings. Each question may contain at most 20,000 characters across its ID, instructions, and criteria.
   *
   * The `type` can be one of:
   *
   * - `choice`: Selects one option from a defined set. Requires `criteria` to be an object mapping 1 to 255 nonblank option names to nonblank string descriptions. For example:
   *
   * ```json
   * {
   * "team": {
   * "type": "choice",
   * "instructions": "Which team should handle this ticket?",
   * "criteria": {
   * "billing": "Payments, charges, and refunds",
   * "technical_support": "Product errors and troubleshooting"
   * }
   * }
   * }
   * ```
   *
   * - `noul`: Estimates the probability that the answer to a true-or-false question is true. `criteria` can take the fields `true` or `false`, or both, with nonblank string descriptions. Omit `criteria` to use the question alone. For example, both of the following are valid:
   *
   * ```json
   * {
   * "escalate": {
   * "type": "noul",
   * "instructions": "Does this ticket need escalation?",
   * "criteria": {
   * "true": "Suspected fraud or an exception to standard policy",
   * "false": "A routine issue frontline support can resolve"
   * }
   * }
   * }
   * ```
   *
   * or
   *
   * ```json
   * {
   * "escalate": {
   * "type": "noul",
   * "instructions": "Does this ticket need escalation?"
   * }
   * }
   * ```
   *
   * - `score`: Rates the state on an ordered scale. Requires `criteria` to be an array of 2 to 10 unique, nonblank string descriptions, ordered from low to high. Array positions define levels starting at 0. For example:
   *
   * ```json
   * {
   * "urgency": {
   * "type": "score",
   * "instructions": "How urgent is this ticket?",
   * "criteria": [
   * "Routine: can wait a few days",
   * "Time-sensitive: needs attention today",
   * "Critical: needs immediate action"
   * ]
   * }
   * }
   * ```
   */
  questions?: JsonValue | undefined;
  /** Function options. Omitted fields fall back to their documented defaults. */
  options?: AiDecideOptions | undefined;
}

export interface AiDecideResponse {
  /**
   * A JSON object containing an `answers` map with one answer for each question, keyed by the same IDs as `questions`.
   *
   * Each answer has a `type` matching its question and the following fields:
   *
   * - `choice`: choice is the highest-probability option from `criteria`. `probabilities` maps every option name to its probability. `confidence` is a number from 0 to 1 indicating how well the state supports the assessment. The `probabilities` values sum to 1. For example:
   *
   * ```json
   * {
   * "answers": {
   * "team": {
   * "type": "choice",
   * "choice": "billing",
   * "probabilities": {
   * "billing": 0.85,
   * "technical_support": 0.15
   * },
   * "confidence": 0.9
   * }
   * }
   * }
   * ```
   *
   * - `noul`: `probability` is a number from 0 to 1 estimating the probability that the answer is true. For example:
   *
   * ```json
   * {
   * "answers": {
   * "escalate": {
   * "type": "noul",
   * "probability": 0.8
   * }
   * }
   * }
   * ```
   *
   * - `score`: score is a numeric rating on the zero-based scale defined by `criteria`. It can fall between levels, from 0 to the number of levels minus 1. `probabilities` maps each level index to its probability, and `legend` maps each index to its original description. Both maps use string keys such as "0", "1", and "2". `confidence` is a number from 0 to 1 indicating how well the state supports the assessment. The `probabilities` values sum to 1. Depending on the model, `score` may be truncated and `probabilities` rounded to 2 decimal places while preserving a sum of 1, so the score can differ slightly from the probability-weighted mean computed from the returned probabilities. For example:
   *
   * ```json
   * {
   * "answers": {
   * "urgency": {
   * "type": "score",
   * "score": 1.6,
   * "probabilities": {
   * "0": 0.1,
   * "1": 0.2,
   * "2": 0.7
   * },
   * "legend": {
   * "0": "Routine: can wait a few days",
   * "1": "Time-sensitive: needs attention today",
   * "2": "Critical: needs immediate action"
   * },
   * "confidence": 0.85
   * }
   * }
   * }
   * ```
   */
  response?: JsonValue | undefined;
  /** Metadata identifying the function API version used for this request. */
  metadata?: AiDecideResponseMetadata | undefined;
}

export interface AiDecideResponseMetadata {
  /** The function API version used to evaluate the request. */
  version?: string | undefined;
}

/** A bounding box on a source page; used by bbox-input citations. */
export interface AiExtractBbox {
  /** Pixel coordinates on the page image as [x0, y0, x1, y1]. */
  coord?: bigint[] | undefined;
  /** 0-based page index the box is on. */
  pageId?: bigint | undefined;
}

/** A citation locating an extracted value in the source. start/stop are set for span (STRING input) citations, bbox for bbox (parsed-document input) citations. */
export interface AiExtractCitation {
  /** Integer matching a citation_ids entry on an extracted field. */
  id?: bigint | undefined;
  /** Inclusive 0-based character offset into the input string; set for span citations. */
  start?: bigint | undefined;
  /** Exclusive 0-based character offset into the input string; set for span citations. */
  stop?: bigint | undefined;
  /** Bounding boxes locating the citation on the source pages; set for bbox citations. */
  bbox?: AiExtractBbox[] | undefined;
}

/** ai_extract */
export interface AiExtractOptions {
  /** Natural-language guidance that steers how data is extracted (up to 20,000 characters). */
  instructions?: string | undefined;
  /** The function version to invoke. Defaults to the latest version. Supported versions: ["2.1"]. */
  version?: string | undefined;
  /** Extraction mode. Supported modes: "precision" — more powerful extraction for complex schemas, long documents, and reasoning-heavy extractions. Defaults to none (standard extraction). */
  mode?: string | undefined;
  /**
   * When true, includes citation metadata locating each extracted value in the source. Depending on the type of input, citations can be one of two types:
   *
   * For raw text (STRING) inputs, a citation is a span of text in the original input. Each object in `metadata.citations` has an `id` (integer matching a `citation_ids` entry on a field), a `start` (inclusive 0-based character offset into the input string), and a `stop` (exclusive 0-based character offset into the input string).
   *
   * For PDF documents and images (when using ai_extract downstream of ai_parse_document), a citation is a bounding box in the original input. Each object in `metadata.citations` has an `id` (integer matching a `citation_ids` entry on a field) and a `bbox` (array of {coord, page_id} objects, identical in shape to element.bbox in ai_parse_document output; coord is pixel coordinates on the page image as [x0, y0, x1, y1], and page_id is a 0-based page index).
   */
  enableCitations?: boolean | undefined;
  /** When true, includes a per-field confidence score in the response. */
  enableConfidenceScores?: boolean | undefined;
}

export interface AiExtractRequest {
  /** The text to extract from. It accepts a plain string or the response object of [ai_parse_document](:method:AiFunctions/AiParseDocument). */
  content?: JsonValue | undefined;
  /** The extraction schema defining the fields to extract. Either a JSON array of field names, assumed to be strings (e.g. ["company", "valuation"]), or a JSON object mapping each field to its type/description (e.g. {"company": {"type": "string", "description": "the company name"}}). Enum fields list their values in "labels" (e.g. {"currency": {"type": "enum", "labels": ["USD", "EUR"]}}). Primitive and enum fields are nullable by default. Accepts up to 256 fields, 12 levels of nesting, and 500 enum values. Supported field types are string, integer, number, boolean, enum, object (fields in "properties"), and array (element schema in "items"). */
  schema?: JsonValue | undefined;
  /** Function options. Omitted fields fall back to their documented defaults. */
  options?: AiExtractOptions | undefined;
}

export interface AiExtractResponse {
  /** The function result as a JSON value. When `enable_confidence_scores` and `enable_citations` are true, `confidence` and `citation_ids` are included in each response field, respectively. */
  response?: JsonValue | undefined;
  /** Additional metadata returned by AI Extract. */
  metadata?: AiExtractResponseMetadata | undefined;
}

export interface AiExtractResponseMetadata {
  /** The resolved function version. */
  version?: string | undefined;
  /** The resolved extraction mode; present when a non-default mode was used. */
  mode?: string | undefined;
  /** How the source was chunked for citation offsets (span for text input, bbox for parsed-document input); present when citations are enabled. */
  chunkType?: string | undefined;
  /** Citation objects locating each result in the source; present when citations are enabled. */
  citations?: AiExtractCitation[] | undefined;
}

/** Metadata about the source file; present only for file-path input. */
export interface AiParseDocumentFileMetadata {
  /** Unity Catalog volume path of the source file. */
  filePath?: string | undefined;
  /** Base name of the source file. */
  fileName?: string | undefined;
  /** Size of the source file in bytes. */
  fileSize?: bigint | undefined;
  /** Last-modified timestamp of the source file, as an HTTP date string. */
  fileModificationTime?: string | undefined;
}

/** ai_parse_document */
export interface AiParseDocumentOptions {
  /** The ai_parse_document output schema version. Supported value: "2.0". */
  version?: string | undefined;
  /** Element types for which an AI-generated description is produced. Use "*" (default) to generate descriptions for all supported element types, "figure" to generate them for figures only, or "" (empty string) to generate none. Only figure descriptions are supported for version "2.0", so "*" and "figure" produce the same behavior. */
  descriptionElementTypes?: string | undefined;
  /** Unity Catalog volume path where rendered page and element images are written. */
  imageOutputPath?: string | undefined;
  /** Pages to parse (1-indexed), as a comma-separated list of page numbers or ranges (e.g. "1,3,5-10"). */
  pageRange?: string | undefined;
}

/** A single page that failed to parse while the overall request succeeded. */
export interface AiParseDocumentPageError {
  /** Message describing why the page failed. */
  errorMessage?: string | undefined;
  /** 0-based index of the page that failed. */
  pageId?: bigint | undefined;
}

export interface AiParseDocumentRequest {
  /** The document to parse. The REST API accepts a Unity Catalog volume path to the source file or a base64 data URL containing the file bytes (for example, data:application/pdf;base64,<encoded-file-bytes> or data:image/jpeg;base64,<encoded-file-bytes>). Supported formats: PDF, DOCX, DOC, PPTX, PPT, JPG, JPEG, PNG, TIFF. Accepts up to 100 pages and 100 MB per document. */
  content?: string | undefined;
  /** Function options. Omitted fields fall back to their documented defaults. */
  options?: AiParseDocumentOptions | undefined;
}

export interface AiParseDocumentResponse {
  /** The parsed document as a JSON value, containing the extracted pages and elements. */
  document?: JsonValue | undefined;
  /** Per-page partial-failure details; present when the request succeeds (2xx) but individual pages fail. */
  errorStatus?: AiParseDocumentPageError[] | undefined;
  /** Additional metadata returned by AI Parse Document. */
  metadata?: AiParseDocumentResponseMetadata | undefined;
}

export interface AiParseDocumentResponseMetadata {
  /** Unique identifier for the parse request. */
  id?: string | undefined;
  /** The resolved function version. */
  version?: string | undefined;
  /** Describes the source file; present only for file-path input. */
  fileMetadata?: AiParseDocumentFileMetadata | undefined;
}

/**
 * The AI Functions Asynchronous API lets you process large volumes of requests as a batch in a single call.
 *
 * For examples, see [`ai_parse_document`](/agents/agent-bricks/document-parsing#asynchronous-api),
 * [`ai_extract`](/agents/agent-bricks/info-extraction#asynchronous-api), and
 * [`ai_classify`](/agents/agent-bricks/classification#asynchronous-api).
 */
export interface Batch {
  /** Output only. Unique identifier of the batch, returned by create. Format: `batch_<id>`. */
  name?: string | undefined;
  /** The AI function: `ai_classify`, `ai_decide`, `ai_extract`, or `ai_parse_document`. */
  endpoint?: string | undefined;
  /**
   * Unity Catalog volume path of the JSONL input file (or a volume directory for `ai_parse_document`). Each line is one request in the form `{"custom_id": ..., "body": ...}`, up to 50,000 requests and 200 MiB.
   *
   * `body` holds per-request arguments under their SQL parameter names (see `params`). Inline binary and base64 media inputs are not supported; pass Unity Catalog volume paths for multimodal media (for example, documents for `ai_parse_document` and image files for `ai_decide`).
   *
   * For example, a line for `ai_classify` with per-row `labels`:
   *
   * ```json
   * {"custom_id": "ticket-1", "body": {"content": "The mug arrived damaged.", "labels": ["refund", "support"]}}
   * ```
   *
   * For example, a line for `ai_decide` with an image in a volume:
   *
   * ```json
   * {"custom_id": "ticket-1", "body": {"state": [{"type": "text", "text": "The mug arrived damaged."}, {"type": "image", "file": "/Volumes/main/default/batch/ticket-1.png"}]}}
   * ```
   */
  inputRef?: string | undefined;
  /**
   * Parameters applied to every request in the batch, using each function's SQL parameter names. Put function options, such as `version`, in a nested `options` object.
   *
   * Argument placement follows each function's SQL signature:
   *
   * - **Constant literal parameters in SQL** (for example, `schema`, `questions`, or `options`): go in `params` only.
   * - **SQL expression parameters** (for example, `content`, `state`, or `labels`): go in every request's `body`. Non-input expression parameters (such as `labels`) can alternatively go in `params` to share one value across the batch, never in both.
   *
   * For each function's parameters, see the SQL docs at [AI Functions](/large-language-models/ai-functions).
   */
  params?: JsonObject | undefined;
  /** Unity Catalog volume path to write the JSONL output file to. If the path is a directory, the file is `<path>/<name>_output.jsonl`. Each line is the result of one request, in the form `{"custom_id": ..., "response": ...}`, or `{"custom_id": ..., "error": {"type": ..., "message": ...}}` for a request that failed or did not finish. */
  outputRef?: string | undefined;
  /** Output only. The status of the batch. A batch starts as `PENDING`, runs as `IN_PROGRESS` until the output file is written, and ends as `COMPLETED`. A running batch that is cancelled is `CANCELLING`, then `CANCELLED`. A `COMPLETED` batch can include requests that failed, and a `FAILED` batch has no `output_ref`. */
  status?: BatchStatus | undefined;
  /** Output only. The time when the batch was created. */
  createTime?: Temporal.Instant | undefined;
  /**
   * Output only. The number of requests in the batch, by result. Returned when you get a batch, not when you list
   * batches.
   */
  requestCounts?: BatchRequestCounts | undefined;
  /**
   * Output only. The percentage of requests that are processed, from 0 to 100. Returned when you get a batch, not when you
   * list batches.
   */
  percentComplete?: number | undefined;
}

/** Counts of the requests in a batch. */
export interface BatchRequestCounts {
  /** Output only. The number of requests in the batch. */
  total?: bigint | undefined;
  /** Output only. The number of requests that were processed successfully. */
  succeeded?: bigint | undefined;
  /** Output only. The number of requests that failed. The service does not retry them. */
  failed?: bigint | undefined;
}

export interface CancelBatchRequest {
  /** Unique identifier of the batch. Format: `batch_<id>`. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CancelBatchResponse {}

export interface CreateBatchRequest {
  /** The batch to create. */
  batch?: Batch | undefined;
}

export interface GetBatchRequest {
  /** Unique identifier of the batch. Format: `batch_<id>`. */
  name?: string | undefined;
}

export interface ListBatchesRequest {
  /** Maximum number of batches to return in one page. */
  pageSize?: number | undefined;
  /** A page token from a previous call to list batches. Omit it to get the first page. */
  pageToken?: string | undefined;
}

export interface ListBatchesResponse {
  /** The batches in this page. */
  batches?: Batch[] | undefined;
  /** A token to get the next page. It is empty on the last page. */
  nextPageToken?: string | undefined;
}

export const unmarshalAiClassifyOptionsSchema: z.ZodType<AiClassifyOptions> = z
  .object({
    instructions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    multilabel: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    enable_confidence_scores: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    enable_rationales: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    instructions: d.instructions,
    version: d.version,
    multilabel: d.multilabel,
    enableConfidenceScores: d.enable_confidence_scores,
    enableRationales: d.enable_rationales,
  }));

export const unmarshalAiClassifyRequestSchema: z.ZodType<AiClassifyRequest> = z
  .object({
    content: jsonValueSchema.optional(),
    labels: jsonValueSchema.optional(),
    options: z
      .lazy(() => unmarshalAiClassifyOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    content: d.content,
    labels: d.labels,
    options: d.options,
  }));

export const unmarshalAiClassifyResponseSchema: z.ZodType<AiClassifyResponse> =
  z
    .object({
      response: jsonValueSchema.optional(),
      metadata: z
        .lazy(() => unmarshalAiClassifyResponseMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      response: d.response,
      metadata: d.metadata,
    }));

export const unmarshalAiClassifyResponseMetadataSchema: z.ZodType<AiClassifyResponseMetadata> =
  z
    .object({
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
    }));

export const unmarshalAiDecideOptionsSchema: z.ZodType<AiDecideOptions> = z
  .object({
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    version: d.version,
  }));

export const unmarshalAiDecideRequestSchema: z.ZodType<AiDecideRequest> = z
  .object({
    state: jsonValueSchema.optional(),
    questions: jsonValueSchema.optional(),
    options: z
      .lazy(() => unmarshalAiDecideOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    state: d.state,
    questions: d.questions,
    options: d.options,
  }));

export const unmarshalAiDecideResponseSchema: z.ZodType<AiDecideResponse> = z
  .object({
    response: jsonValueSchema.optional(),
    metadata: z
      .lazy(() => unmarshalAiDecideResponseMetadataSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    response: d.response,
    metadata: d.metadata,
  }));

export const unmarshalAiDecideResponseMetadataSchema: z.ZodType<AiDecideResponseMetadata> =
  z
    .object({
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
    }));

export const unmarshalAiExtractBboxSchema: z.ZodType<AiExtractBbox> = z
  .object({
    coord: z
      .array(
        z
          .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
          .transform(v => BigInt(v))
      )
      .nullish()
      .transform(v => v ?? undefined),
    page_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    coord: d.coord,
    pageId: d.page_id,
  }));

export const unmarshalAiExtractCitationSchema: z.ZodType<AiExtractCitation> = z
  .object({
    id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    start: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    stop: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    bbox: z
      .array(z.lazy(() => unmarshalAiExtractBboxSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    start: d.start,
    stop: d.stop,
    bbox: d.bbox,
  }));

export const unmarshalAiExtractOptionsSchema: z.ZodType<AiExtractOptions> = z
  .object({
    instructions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mode: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_citations: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    enable_confidence_scores: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    instructions: d.instructions,
    version: d.version,
    mode: d.mode,
    enableCitations: d.enable_citations,
    enableConfidenceScores: d.enable_confidence_scores,
  }));

export const unmarshalAiExtractRequestSchema: z.ZodType<AiExtractRequest> = z
  .object({
    content: jsonValueSchema.optional(),
    schema: jsonValueSchema.optional(),
    options: z
      .lazy(() => unmarshalAiExtractOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    content: d.content,
    schema: d.schema,
    options: d.options,
  }));

export const unmarshalAiExtractResponseSchema: z.ZodType<AiExtractResponse> = z
  .object({
    response: jsonValueSchema.optional(),
    metadata: z
      .lazy(() => unmarshalAiExtractResponseMetadataSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    response: d.response,
    metadata: d.metadata,
  }));

export const unmarshalAiExtractResponseMetadataSchema: z.ZodType<AiExtractResponseMetadata> =
  z
    .object({
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      chunk_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      citations: z
        .array(z.lazy(() => unmarshalAiExtractCitationSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
      mode: d.mode,
      chunkType: d.chunk_type,
      citations: d.citations,
    }));

export const unmarshalAiParseDocumentFileMetadataSchema: z.ZodType<AiParseDocumentFileMetadata> =
  z
    .object({
      file_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_size: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      file_modification_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filePath: d.file_path,
      fileName: d.file_name,
      fileSize: d.file_size,
      fileModificationTime: d.file_modification_time,
    }));

export const unmarshalAiParseDocumentOptionsSchema: z.ZodType<AiParseDocumentOptions> =
  z
    .object({
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description_element_types: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      image_output_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_range: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
      descriptionElementTypes: d.description_element_types,
      imageOutputPath: d.image_output_path,
      pageRange: d.page_range,
    }));

export const unmarshalAiParseDocumentPageErrorSchema: z.ZodType<AiParseDocumentPageError> =
  z
    .object({
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      errorMessage: d.error_message,
      pageId: d.page_id,
    }));

export const unmarshalAiParseDocumentRequestSchema: z.ZodType<AiParseDocumentRequest> =
  z
    .object({
      content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      options: z
        .lazy(() => unmarshalAiParseDocumentOptionsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      content: d.content,
      options: d.options,
    }));

export const unmarshalAiParseDocumentResponseSchema: z.ZodType<AiParseDocumentResponse> =
  z
    .object({
      document: jsonValueSchema.optional(),
      error_status: z
        .array(z.lazy(() => unmarshalAiParseDocumentPageErrorSchema))
        .nullish()
        .transform(v => v ?? undefined),
      metadata: z
        .lazy(() => unmarshalAiParseDocumentResponseMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      document: d.document,
      errorStatus: d.error_status,
      metadata: d.metadata,
    }));

export const unmarshalAiParseDocumentResponseMetadataSchema: z.ZodType<AiParseDocumentResponseMetadata> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_metadata: z
        .lazy(() => unmarshalAiParseDocumentFileMetadataSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      version: d.version,
      fileMetadata: d.file_metadata,
    }));

export const unmarshalBatchSchema: z.ZodType<Batch> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    input_ref: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    params: jsonObjectSchema.nullish().transform(v => v ?? undefined),
    output_ref: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    request_counts: z
      .lazy(() => unmarshalBatchRequestCountsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    percent_complete: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    endpoint: d.endpoint,
    inputRef: d.input_ref,
    params: d.params,
    outputRef: d.output_ref,
    status: d.status,
    createTime: d.create_time,
    requestCounts: d.request_counts,
    percentComplete: d.percent_complete,
  }));

export const unmarshalBatchRequestCountsSchema: z.ZodType<BatchRequestCounts> =
  z
    .object({
      total: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      succeeded: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      failed: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      total: d.total,
      succeeded: d.succeeded,
      failed: d.failed,
    }));

export const unmarshalCancelBatchRequestSchema: z.ZodType<CancelBatchRequest> =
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

export const unmarshalCancelBatchResponseSchema: z.ZodType<CancelBatchResponse> =
  z.object({});

export const unmarshalCreateBatchRequestSchema: z.ZodType<CreateBatchRequest> =
  z
    .object({
      batch: z
        .lazy(() => unmarshalBatchSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      batch: d.batch,
    }));

export const unmarshalGetBatchRequestSchema: z.ZodType<GetBatchRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalListBatchesRequestSchema: z.ZodType<ListBatchesRequest> =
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

export const unmarshalListBatchesResponseSchema: z.ZodType<ListBatchesResponse> =
  z
    .object({
      batches: z
        .array(z.lazy(() => unmarshalBatchSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      batches: d.batches,
      nextPageToken: d.next_page_token,
    }));

export const marshalAiClassifyOptionsSchema: z.ZodType = z
  .object({
    instructions: z.string().optional(),
    version: z.string().optional(),
    multilabel: z.boolean().optional(),
    enableConfidenceScores: z.boolean().optional(),
    enableRationales: z.boolean().optional(),
  })
  .transform(d => ({
    instructions: d.instructions,
    version: d.version,
    multilabel: d.multilabel,
    enable_confidence_scores: d.enableConfidenceScores,
    enable_rationales: d.enableRationales,
  }));

export const marshalAiClassifyRequestSchema: z.ZodType = z
  .object({
    content: jsonValueSchema.optional(),
    labels: jsonValueSchema.optional(),
    options: z.lazy(() => marshalAiClassifyOptionsSchema).optional(),
  })
  .transform(d => ({
    content: d.content,
    labels: d.labels,
    options: d.options,
  }));

export const marshalAiClassifyResponseSchema: z.ZodType = z
  .object({
    response: jsonValueSchema.optional(),
    metadata: z.lazy(() => marshalAiClassifyResponseMetadataSchema).optional(),
  })
  .transform(d => ({
    response: d.response,
    metadata: d.metadata,
  }));

export const marshalAiClassifyResponseMetadataSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
  }));

export const marshalAiDecideOptionsSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
  }));

export const marshalAiDecideRequestSchema: z.ZodType = z
  .object({
    state: jsonValueSchema.optional(),
    questions: jsonValueSchema.optional(),
    options: z.lazy(() => marshalAiDecideOptionsSchema).optional(),
  })
  .transform(d => ({
    state: d.state,
    questions: d.questions,
    options: d.options,
  }));

export const marshalAiDecideResponseSchema: z.ZodType = z
  .object({
    response: jsonValueSchema.optional(),
    metadata: z.lazy(() => marshalAiDecideResponseMetadataSchema).optional(),
  })
  .transform(d => ({
    response: d.response,
    metadata: d.metadata,
  }));

export const marshalAiDecideResponseMetadataSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
  }));

export const marshalAiExtractBboxSchema: z.ZodType = z
  .object({
    coord: z.array(z.bigint()).optional(),
    pageId: z.bigint().optional(),
  })
  .transform(d => ({
    coord: d.coord,
    page_id: d.pageId,
  }));

export const marshalAiExtractCitationSchema: z.ZodType = z
  .object({
    id: z.bigint().optional(),
    start: z.bigint().optional(),
    stop: z.bigint().optional(),
    bbox: z.array(z.lazy(() => marshalAiExtractBboxSchema)).optional(),
  })
  .transform(d => ({
    id: d.id,
    start: d.start,
    stop: d.stop,
    bbox: d.bbox,
  }));

export const marshalAiExtractOptionsSchema: z.ZodType = z
  .object({
    instructions: z.string().optional(),
    version: z.string().optional(),
    mode: z.string().optional(),
    enableCitations: z.boolean().optional(),
    enableConfidenceScores: z.boolean().optional(),
  })
  .transform(d => ({
    instructions: d.instructions,
    version: d.version,
    mode: d.mode,
    enable_citations: d.enableCitations,
    enable_confidence_scores: d.enableConfidenceScores,
  }));

export const marshalAiExtractRequestSchema: z.ZodType = z
  .object({
    content: jsonValueSchema.optional(),
    schema: jsonValueSchema.optional(),
    options: z.lazy(() => marshalAiExtractOptionsSchema).optional(),
  })
  .transform(d => ({
    content: d.content,
    schema: d.schema,
    options: d.options,
  }));

export const marshalAiExtractResponseSchema: z.ZodType = z
  .object({
    response: jsonValueSchema.optional(),
    metadata: z.lazy(() => marshalAiExtractResponseMetadataSchema).optional(),
  })
  .transform(d => ({
    response: d.response,
    metadata: d.metadata,
  }));

export const marshalAiExtractResponseMetadataSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
    mode: z.string().optional(),
    chunkType: z.string().optional(),
    citations: z.array(z.lazy(() => marshalAiExtractCitationSchema)).optional(),
  })
  .transform(d => ({
    version: d.version,
    mode: d.mode,
    chunk_type: d.chunkType,
    citations: d.citations,
  }));

export const marshalAiParseDocumentFileMetadataSchema: z.ZodType = z
  .object({
    filePath: z.string().optional(),
    fileName: z.string().optional(),
    fileSize: z.bigint().optional(),
    fileModificationTime: z.string().optional(),
  })
  .transform(d => ({
    file_path: d.filePath,
    file_name: d.fileName,
    file_size: d.fileSize,
    file_modification_time: d.fileModificationTime,
  }));

export const marshalAiParseDocumentOptionsSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
    descriptionElementTypes: z.string().optional(),
    imageOutputPath: z.string().optional(),
    pageRange: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
    description_element_types: d.descriptionElementTypes,
    image_output_path: d.imageOutputPath,
    page_range: d.pageRange,
  }));

export const marshalAiParseDocumentPageErrorSchema: z.ZodType = z
  .object({
    errorMessage: z.string().optional(),
    pageId: z.bigint().optional(),
  })
  .transform(d => ({
    error_message: d.errorMessage,
    page_id: d.pageId,
  }));

export const marshalAiParseDocumentRequestSchema: z.ZodType = z
  .object({
    content: z.string().optional(),
    options: z.lazy(() => marshalAiParseDocumentOptionsSchema).optional(),
  })
  .transform(d => ({
    content: d.content,
    options: d.options,
  }));

export const marshalAiParseDocumentResponseSchema: z.ZodType = z
  .object({
    document: jsonValueSchema.optional(),
    errorStatus: z
      .array(z.lazy(() => marshalAiParseDocumentPageErrorSchema))
      .optional(),
    metadata: z
      .lazy(() => marshalAiParseDocumentResponseMetadataSchema)
      .optional(),
  })
  .transform(d => ({
    document: d.document,
    error_status: d.errorStatus,
    metadata: d.metadata,
  }));

export const marshalAiParseDocumentResponseMetadataSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    version: z.string().optional(),
    fileMetadata: z
      .lazy(() => marshalAiParseDocumentFileMetadataSchema)
      .optional(),
  })
  .transform(d => ({
    id: d.id,
    version: d.version,
    file_metadata: d.fileMetadata,
  }));

export const marshalBatchSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    endpoint: z.string().optional(),
    inputRef: z.string().optional(),
    params: jsonObjectSchema.optional(),
    outputRef: z.string().optional(),
    status: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    requestCounts: z.lazy(() => marshalBatchRequestCountsSchema).optional(),
    percentComplete: z.number().optional(),
  })
  .transform(d => ({
    name: d.name,
    endpoint: d.endpoint,
    input_ref: d.inputRef,
    params: d.params,
    output_ref: d.outputRef,
    status: d.status,
    create_time: d.createTime,
    request_counts: d.requestCounts,
    percent_complete: d.percentComplete,
  }));

export const marshalBatchRequestCountsSchema: z.ZodType = z
  .object({
    total: z.bigint().optional(),
    succeeded: z.bigint().optional(),
    failed: z.bigint().optional(),
  })
  .transform(d => ({
    total: d.total,
    succeeded: d.succeeded,
    failed: d.failed,
  }));

export const marshalCancelBatchRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalCancelBatchResponseSchema: z.ZodType = z.object({});

export const marshalCreateBatchRequestSchema: z.ZodType = z
  .object({
    batch: z.lazy(() => marshalBatchSchema).optional(),
  })
  .transform(d => ({
    batch: d.batch,
  }));

export const marshalGetBatchRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListBatchesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListBatchesResponseSchema: z.ZodType = z
  .object({
    batches: z.array(z.lazy(() => marshalBatchSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    batches: d.batches,
    next_page_token: d.nextPageToken,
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

/** Converts AiClassifyOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyOptions): string =>
    jsonBigint.stringify(marshalAiClassifyOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyOptions =>
    unmarshalAiClassifyOptionsSchema.parse(parseJson(json)),
};

/** Converts AiClassifyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyRequest): string =>
    jsonBigint.stringify(marshalAiClassifyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyRequest =>
    unmarshalAiClassifyRequestSchema.parse(parseJson(json)),
};

/** Converts AiClassifyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyResponse): string =>
    jsonBigint.stringify(marshalAiClassifyResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyResponse =>
    unmarshalAiClassifyResponseSchema.parse(parseJson(json)),
};

/** Converts AiClassifyResponseMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiClassifyResponseMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AiClassifyResponseMetadata): string =>
    jsonBigint.stringify(
      marshalAiClassifyResponseMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiClassifyResponseMetadata =>
    unmarshalAiClassifyResponseMetadataSchema.parse(parseJson(json)),
};

/** Converts AiDecideOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiDecideOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AiDecideOptions): string =>
    jsonBigint.stringify(marshalAiDecideOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiDecideOptions =>
    unmarshalAiDecideOptionsSchema.parse(parseJson(json)),
};

/** Converts AiDecideRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiDecideRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AiDecideRequest): string =>
    jsonBigint.stringify(marshalAiDecideRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiDecideRequest =>
    unmarshalAiDecideRequestSchema.parse(parseJson(json)),
};

/** Converts AiDecideResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiDecideResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AiDecideResponse): string =>
    jsonBigint.stringify(marshalAiDecideResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiDecideResponse =>
    unmarshalAiDecideResponseSchema.parse(parseJson(json)),
};

/** Converts AiDecideResponseMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiDecideResponseMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AiDecideResponseMetadata): string =>
    jsonBigint.stringify(marshalAiDecideResponseMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiDecideResponseMetadata =>
    unmarshalAiDecideResponseMetadataSchema.parse(parseJson(json)),
};

/** Converts AiExtractBbox messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractBbox = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractBbox): string =>
    jsonBigint.stringify(marshalAiExtractBboxSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractBbox =>
    unmarshalAiExtractBboxSchema.parse(parseJson(json)),
};

/** Converts AiExtractCitation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractCitation = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractCitation): string =>
    jsonBigint.stringify(marshalAiExtractCitationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractCitation =>
    unmarshalAiExtractCitationSchema.parse(parseJson(json)),
};

/** Converts AiExtractOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractOptions): string =>
    jsonBigint.stringify(marshalAiExtractOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractOptions =>
    unmarshalAiExtractOptionsSchema.parse(parseJson(json)),
};

/** Converts AiExtractRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractRequest): string =>
    jsonBigint.stringify(marshalAiExtractRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractRequest =>
    unmarshalAiExtractRequestSchema.parse(parseJson(json)),
};

/** Converts AiExtractResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractResponse): string =>
    jsonBigint.stringify(marshalAiExtractResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractResponse =>
    unmarshalAiExtractResponseSchema.parse(parseJson(json)),
};

/** Converts AiExtractResponseMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiExtractResponseMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AiExtractResponseMetadata): string =>
    jsonBigint.stringify(marshalAiExtractResponseMetadataSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiExtractResponseMetadata =>
    unmarshalAiExtractResponseMetadataSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentFileMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentFileMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentFileMetadata): string =>
    jsonBigint.stringify(
      marshalAiParseDocumentFileMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentFileMetadata =>
    unmarshalAiParseDocumentFileMetadataSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentOptions messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentOptions): string =>
    jsonBigint.stringify(marshalAiParseDocumentOptionsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentOptions =>
    unmarshalAiParseDocumentOptionsSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentPageError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentPageError = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentPageError): string =>
    jsonBigint.stringify(marshalAiParseDocumentPageErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentPageError =>
    unmarshalAiParseDocumentPageErrorSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentRequest): string =>
    jsonBigint.stringify(marshalAiParseDocumentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentRequest =>
    unmarshalAiParseDocumentRequestSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentResponse): string =>
    jsonBigint.stringify(marshalAiParseDocumentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentResponse =>
    unmarshalAiParseDocumentResponseSchema.parse(parseJson(json)),
};

/** Converts AiParseDocumentResponseMetadata messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AiParseDocumentResponseMetadata = {
  /** Returns the JSON of the message. */
  toJson: (message: AiParseDocumentResponseMetadata): string =>
    jsonBigint.stringify(
      marshalAiParseDocumentResponseMetadataSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AiParseDocumentResponseMetadata =>
    unmarshalAiParseDocumentResponseMetadataSchema.parse(parseJson(json)),
};

/** Converts Batch messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Batch = {
  /** Returns the JSON of the message. */
  toJson: (message: Batch): string =>
    jsonBigint.stringify(marshalBatchSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Batch =>
    unmarshalBatchSchema.parse(parseJson(json)),
};

/** Converts BatchRequestCounts messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchRequestCounts = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchRequestCounts): string =>
    jsonBigint.stringify(marshalBatchRequestCountsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchRequestCounts =>
    unmarshalBatchRequestCountsSchema.parse(parseJson(json)),
};

/** Converts CancelBatchRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelBatchRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelBatchRequest): string =>
    jsonBigint.stringify(marshalCancelBatchRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelBatchRequest =>
    unmarshalCancelBatchRequestSchema.parse(parseJson(json)),
};

/** Converts CancelBatchResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelBatchResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelBatchResponse): string =>
    jsonBigint.stringify(marshalCancelBatchResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelBatchResponse =>
    unmarshalCancelBatchResponseSchema.parse(parseJson(json)),
};

/** Converts CreateBatchRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateBatchRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateBatchRequest): string =>
    jsonBigint.stringify(marshalCreateBatchRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateBatchRequest =>
    unmarshalCreateBatchRequestSchema.parse(parseJson(json)),
};

/** Converts GetBatchRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetBatchRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetBatchRequest): string =>
    jsonBigint.stringify(marshalGetBatchRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetBatchRequest =>
    unmarshalGetBatchRequestSchema.parse(parseJson(json)),
};

/** Converts ListBatchesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBatchesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBatchesRequest): string =>
    jsonBigint.stringify(marshalListBatchesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBatchesRequest =>
    unmarshalListBatchesRequestSchema.parse(parseJson(json)),
};

/** Converts ListBatchesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListBatchesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListBatchesResponse): string =>
    jsonBigint.stringify(marshalListBatchesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListBatchesResponse =>
    unmarshalListBatchesResponseSchema.parse(parseJson(json)),
};
