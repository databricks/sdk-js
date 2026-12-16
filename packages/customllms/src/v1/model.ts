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

/** States of Custom LLM optimization lifecycle. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const State = {
  STATE_UNSPECIFIED: 'STATE_UNSPECIFIED',
  CREATED: 'CREATED',
  RUNNING: 'RUNNING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export interface CancelCustomLlmOptimizationRunRequest {
  id?: string | undefined;
}

export interface CreateCustomLlmRequest {
  /** Name of the custom LLM. Only alphanumeric characters and dashes allowed. */
  name?: string | undefined;
  /** Instructions for the custom LLM to follow */
  instructions?: string | undefined;
  /**
   * Datasets used for training and evaluating the model, not for inference.
   * Currently, only 1 dataset is accepted.
   */
  datasets?: Dataset[] | undefined;
  /** Guidelines for the custom LLM to adhere to */
  guidelines?: string[] | undefined;
  /**
   * This will soon be deprecated!!
   * Optional: UC path for agent artifacts. If you are using a dataset that you only have read permissions,
   * please provide a destination path where you have write permissions. Please provide this in catalog.schema format.
   */
  agentArtifactPath?: string | undefined;
}

export interface CustomLlm {
  id?: string | undefined;
  /** Name of the custom LLM */
  name?: string | undefined;
  /** Name of the endpoint that will be used to serve the custom LLM */
  endpointName?: string | undefined;
  /** Instructions for the custom LLM to follow */
  instructions?: string | undefined;
  /** Datasets used for training and evaluating the model, not for inference */
  datasets?: Dataset[] | undefined;
  /** Guidelines for the custom LLM to adhere to */
  guidelines?: string[] | undefined;
  /** If optimization is kicked off, tracks the state of the custom LLM */
  optimizationState?: State | undefined;
  /** Creator of the custom LLM */
  creator?: string | undefined;
  /** Creation timestamp of the custom LLM */
  creationTime?: Temporal.Instant | undefined;
  agentArtifactPath?: string | undefined;
}

export interface Dataset {
  table?: Table | undefined;
}

export interface DeleteCustomLlmRequest {
  /** The id of the custom llm */
  id?: string | undefined;
}

export interface GetCustomLlmRequest {
  /** The id of the custom llm */
  id?: string | undefined;
}

export interface StartCustomLlmOptimizationRunRequest {
  /** The Id of the tile. */
  id?: string | undefined;
}

export interface Table {
  /** Full UC table path in catalog.schema.table_name format */
  tablePath?: string | undefined;
  /** Name of the request column */
  requestCol?: string | undefined;
  /** Optional: Name of the response column if the data is labeled */
  responseCol?: string | undefined;
}

export interface UpdateCustomLlmRequest {
  /** The id of the custom llm */
  id?: string | undefined;
  /** The CustomLlm containing the fields which should be updated. */
  customLlm?: CustomLlm | undefined;
  /** The list of the CustomLlm fields to update. These should correspond to the values (or lack thereof) present in `custom_llm`. */
  updateMask?: FieldMask<CustomLlm> | undefined;
}

export const unmarshalCancelCustomLlmOptimizationRunRequestSchema: z.ZodType<CancelCustomLlmOptimizationRunRequest> =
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

export const unmarshalCreateCustomLlmRequestSchema: z.ZodType<CreateCustomLlmRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instructions: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      datasets: z
        .array(z.lazy(() => unmarshalDatasetSchema))
        .nullish()
        .transform(v => v ?? undefined),
      guidelines: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      agent_artifact_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      instructions: d.instructions,
      datasets: d.datasets,
      guidelines: d.guidelines,
      agentArtifactPath: d.agent_artifact_path,
    }));

export const unmarshalCustomLlmSchema: z.ZodType<CustomLlm> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    instructions: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    datasets: z
      .array(z.lazy(() => unmarshalDatasetSchema))
      .nullish()
      .transform(v => v ?? undefined),
    guidelines: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    optimization_state: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creation_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    agent_artifact_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    endpointName: d.endpoint_name,
    instructions: d.instructions,
    datasets: d.datasets,
    guidelines: d.guidelines,
    optimizationState: d.optimization_state,
    creator: d.creator,
    creationTime: d.creation_time,
    agentArtifactPath: d.agent_artifact_path,
  }));

export const unmarshalDatasetSchema: z.ZodType<Dataset> = z
  .object({
    table: z
      .lazy(() => unmarshalTableSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    table: d.table,
  }));

export const unmarshalDeleteCustomLlmRequestSchema: z.ZodType<DeleteCustomLlmRequest> =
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

export const unmarshalGetCustomLlmRequestSchema: z.ZodType<GetCustomLlmRequest> =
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

export const unmarshalStartCustomLlmOptimizationRunRequestSchema: z.ZodType<StartCustomLlmOptimizationRunRequest> =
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

export const unmarshalTableSchema: z.ZodType<Table> = z
  .object({
    table_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    request_col: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    response_col: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tablePath: d.table_path,
    requestCol: d.request_col,
    responseCol: d.response_col,
  }));

export const unmarshalUpdateCustomLlmRequestSchema: z.ZodType<UpdateCustomLlmRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_llm: z
        .lazy(() => unmarshalCustomLlmSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<CustomLlm>(s, customLlmFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      customLlm: d.custom_llm,
      updateMask: d.update_mask,
    }));

export const marshalCancelCustomLlmOptimizationRunRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalCreateCustomLlmRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    instructions: z.string().optional(),
    datasets: z.array(z.lazy(() => marshalDatasetSchema)).optional(),
    guidelines: z.array(z.string()).optional(),
    agentArtifactPath: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    instructions: d.instructions,
    datasets: d.datasets,
    guidelines: d.guidelines,
    agent_artifact_path: d.agentArtifactPath,
  }));

export const marshalCustomLlmSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    name: z.string().optional(),
    endpointName: z.string().optional(),
    instructions: z.string().optional(),
    datasets: z.array(z.lazy(() => marshalDatasetSchema)).optional(),
    guidelines: z.array(z.string()).optional(),
    optimizationState: z.string().optional(),
    creator: z.string().optional(),
    creationTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    agentArtifactPath: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    endpoint_name: d.endpointName,
    instructions: d.instructions,
    datasets: d.datasets,
    guidelines: d.guidelines,
    optimization_state: d.optimizationState,
    creator: d.creator,
    creation_time: d.creationTime,
    agent_artifact_path: d.agentArtifactPath,
  }));

export const marshalDatasetSchema: z.ZodType = z
  .object({
    table: z.lazy(() => marshalTableSchema).optional(),
  })
  .transform(d => ({
    table: d.table,
  }));

export const marshalDeleteCustomLlmRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetCustomLlmRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalStartCustomLlmOptimizationRunRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalTableSchema: z.ZodType = z
  .object({
    tablePath: z.string().optional(),
    requestCol: z.string().optional(),
    responseCol: z.string().optional(),
  })
  .transform(d => ({
    table_path: d.tablePath,
    request_col: d.requestCol,
    response_col: d.responseCol,
  }));

export const marshalUpdateCustomLlmRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    customLlm: z.lazy(() => marshalCustomLlmSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    id: d.id,
    custom_llm: d.customLlm,
    update_mask: d.updateMask,
  }));

const customLlmFieldMaskSchema: FieldMaskSchema = {
  agentArtifactPath: {wire: 'agent_artifact_path'},
  creationTime: {wire: 'creation_time'},
  creator: {wire: 'creator'},
  datasets: {wire: 'datasets'},
  endpointName: {wire: 'endpoint_name'},
  guidelines: {wire: 'guidelines'},
  id: {wire: 'id'},
  instructions: {wire: 'instructions'},
  name: {wire: 'name'},
  optimizationState: {wire: 'optimization_state'},
};

export function customLlmFieldMask(...paths: string[]): FieldMask<CustomLlm> {
  return FieldMask.build<CustomLlm>(paths, customLlmFieldMaskSchema);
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

/** Converts CancelCustomLlmOptimizationRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CancelCustomLlmOptimizationRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CancelCustomLlmOptimizationRunRequest): string =>
    jsonBigint.stringify(
      marshalCancelCustomLlmOptimizationRunRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CancelCustomLlmOptimizationRunRequest =>
    unmarshalCancelCustomLlmOptimizationRunRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCustomLlmRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCustomLlmRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCustomLlmRequest): string =>
    jsonBigint.stringify(marshalCreateCustomLlmRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCustomLlmRequest =>
    unmarshalCreateCustomLlmRequestSchema.parse(parseJson(json)),
};

/** Converts CustomLlm messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomLlm = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomLlm): string =>
    jsonBigint.stringify(marshalCustomLlmSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomLlm =>
    unmarshalCustomLlmSchema.parse(parseJson(json)),
};

/** Converts Dataset messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Dataset = {
  /** Returns the JSON of the message. */
  toJson: (message: Dataset): string =>
    jsonBigint.stringify(marshalDatasetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Dataset =>
    unmarshalDatasetSchema.parse(parseJson(json)),
};

/** Converts DeleteCustomLlmRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCustomLlmRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCustomLlmRequest): string =>
    jsonBigint.stringify(marshalDeleteCustomLlmRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCustomLlmRequest =>
    unmarshalDeleteCustomLlmRequestSchema.parse(parseJson(json)),
};

/** Converts GetCustomLlmRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCustomLlmRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCustomLlmRequest): string =>
    jsonBigint.stringify(marshalGetCustomLlmRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCustomLlmRequest =>
    unmarshalGetCustomLlmRequestSchema.parse(parseJson(json)),
};

/** Converts StartCustomLlmOptimizationRunRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const StartCustomLlmOptimizationRunRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: StartCustomLlmOptimizationRunRequest): string =>
    jsonBigint.stringify(
      marshalStartCustomLlmOptimizationRunRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): StartCustomLlmOptimizationRunRequest =>
    unmarshalStartCustomLlmOptimizationRunRequestSchema.parse(parseJson(json)),
};

/** Converts Table messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Table = {
  /** Returns the JSON of the message. */
  toJson: (message: Table): string =>
    jsonBigint.stringify(marshalTableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Table =>
    unmarshalTableSchema.parse(parseJson(json)),
};

/** Converts UpdateCustomLlmRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCustomLlmRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCustomLlmRequest): string =>
    jsonBigint.stringify(marshalUpdateCustomLlmRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCustomLlmRequest =>
    unmarshalUpdateCustomLlmRequestSchema.parse(parseJson(json)),
};
