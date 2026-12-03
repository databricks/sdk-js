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
export const ForecastingExperiment_State = {
  /** The forecasting experiment is pending and has not started yet. */
  PENDING: 'PENDING',
  /** The forecasting experiment is currently running. */
  RUNNING: 'RUNNING',
  /** The forecasting experiment has completed successfully. */
  SUCCEEDED: 'SUCCEEDED',
  /** The forecasting experiment has failed. */
  FAILED: 'FAILED',
  /** The forecasting experiment has been cancelled. */
  CANCELLED: 'CANCELLED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type ForecastingExperiment_State =
  | (typeof ForecastingExperiment_State)[keyof typeof ForecastingExperiment_State]
  | (string & {});

export interface CreateForecastingExperimentRequest {
  /** The fully qualified path of a Unity Catalog table, formatted as catalog_name.schema_name.table_name, used as training data for the forecasting model. */
  trainDataPath?: string | undefined;
  /** The column in the input training table used as the prediction target for model training. The values in this column are used as the ground truth for model training. */
  targetColumn?: string | undefined;
  /** The column in the input training table that represents each row's timestamp. */
  timeColumn?: string | undefined;
  /**
   * The time interval between consecutive rows in the time series data.
   * Possible values include: '1 second', '1 minute', '5 minutes', '10 minutes', '15 minutes', '30 minutes', 'Hourly', 'Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'.
   */
  forecastGranularity?: string | undefined;
  /** The number of time steps into the future to make predictions, calculated as a multiple of forecast_granularity. This value represents how far ahead the model should forecast. */
  forecastHorizon?: bigint | undefined;
  /** The evaluation metric used to optimize the forecasting model. */
  primaryMetric?: string | undefined;
  /** List of frameworks to include for model tuning. Possible values are 'Prophet', 'ARIMA', 'DeepAR'. An empty list includes all supported frameworks. */
  trainingFrameworks?: string[] | undefined;
  /** The path in the workspace to store the created experiment. */
  experimentPath?: string | undefined;
  /** The maximum duration for the experiment in minutes. The experiment stops automatically if it exceeds this limit. */
  maxRuntime?: bigint | undefined;
  /** // The column in the training table used for custom data splits. Values must be 'train', 'validate', or 'test'. */
  splitColumn?: string | undefined;
  /** The column in the training table used to customize weights for each time series. */
  customWeightsColumn?: string | undefined;
  /** The fully qualified path of a Unity Catalog model, formatted as catalog_name.schema_name.model_name, used to store the best model. */
  registerTo?: string | undefined;
  /** The region code(s) to automatically add holiday features. Currently supports only one region. */
  holidayRegions?: string[] | undefined;
  /** The column in the training table used to group the dataset for predicting individual time series. */
  timeseriesIdentifierColumns?: string[] | undefined;
  /** The fully qualified path of a Unity Catalog table, formatted as catalog_name.schema_name.table_name, used to store predictions. */
  predictionDataPath?: string | undefined;
  /**
   * Specifies the list of feature columns to include in model training. These columns must exist
   * in the training data and be of type string, numerical, or boolean. If not specified, no additional
   * features will be included.
   * Note: Certain columns are automatically handled:
   * - Automatically excluded: split_column, target_column, custom_weights_column.
   * - Automatically included: time_column.
   */
  includeFeatures?: string[] | undefined;
  /** The fully qualified path of a Unity Catalog table, formatted as catalog_name.schema_name.table_name, used to store future feature data for predictions. */
  futureFeatureDataPath?: string | undefined;
}

export interface CreateForecastingExperimentResponse {
  /** The unique ID of the created forecasting experiment */
  experimentId?: string | undefined;
}

/** Represents a forecasting experiment with its unique identifier, URL, and state. */
export interface ForecastingExperiment {
  /** The unique ID for the forecasting experiment. */
  experimentId?: string | undefined;
  /** The URL to the forecasting experiment page. */
  experimentPageUrl?: string | undefined;
  /** The current state of the forecasting experiment. */
  state?: ForecastingExperiment_State | undefined;
}

export interface GetForecastingExperimentRequest {
  /** The unique ID of a forecasting experiment */
  experimentId?: string | undefined;
}

export const unmarshalCreateForecastingExperimentRequestSchema: z.ZodType<CreateForecastingExperimentRequest> =
  z
    .object({
      train_data_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      target_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      time_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      forecast_granularity: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      forecast_horizon: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      primary_metric: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      training_frameworks: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      experiment_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_runtime: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      split_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_weights_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      register_to: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      holiday_regions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      timeseries_identifier_columns: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      prediction_data_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_features: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      future_feature_data_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      trainDataPath: d.train_data_path,
      targetColumn: d.target_column,
      timeColumn: d.time_column,
      forecastGranularity: d.forecast_granularity,
      forecastHorizon: d.forecast_horizon,
      primaryMetric: d.primary_metric,
      trainingFrameworks: d.training_frameworks,
      experimentPath: d.experiment_path,
      maxRuntime: d.max_runtime,
      splitColumn: d.split_column,
      customWeightsColumn: d.custom_weights_column,
      registerTo: d.register_to,
      holidayRegions: d.holiday_regions,
      timeseriesIdentifierColumns: d.timeseries_identifier_columns,
      predictionDataPath: d.prediction_data_path,
      includeFeatures: d.include_features,
      futureFeatureDataPath: d.future_feature_data_path,
    }));

export const unmarshalCreateForecastingExperimentResponseSchema: z.ZodType<CreateForecastingExperimentResponse> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const unmarshalForecastingExperimentSchema: z.ZodType<ForecastingExperiment> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      experiment_page_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
      experimentPageUrl: d.experiment_page_url,
      state: d.state,
    }));

export const unmarshalGetForecastingExperimentRequestSchema: z.ZodType<GetForecastingExperimentRequest> =
  z
    .object({
      experiment_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      experimentId: d.experiment_id,
    }));

export const marshalCreateForecastingExperimentRequestSchema: z.ZodType = z
  .object({
    trainDataPath: z.string().optional(),
    targetColumn: z.string().optional(),
    timeColumn: z.string().optional(),
    forecastGranularity: z.string().optional(),
    forecastHorizon: z.bigint().optional(),
    primaryMetric: z.string().optional(),
    trainingFrameworks: z.array(z.string()).optional(),
    experimentPath: z.string().optional(),
    maxRuntime: z.bigint().optional(),
    splitColumn: z.string().optional(),
    customWeightsColumn: z.string().optional(),
    registerTo: z.string().optional(),
    holidayRegions: z.array(z.string()).optional(),
    timeseriesIdentifierColumns: z.array(z.string()).optional(),
    predictionDataPath: z.string().optional(),
    includeFeatures: z.array(z.string()).optional(),
    futureFeatureDataPath: z.string().optional(),
  })
  .transform(d => ({
    train_data_path: d.trainDataPath,
    target_column: d.targetColumn,
    time_column: d.timeColumn,
    forecast_granularity: d.forecastGranularity,
    forecast_horizon: d.forecastHorizon,
    primary_metric: d.primaryMetric,
    training_frameworks: d.trainingFrameworks,
    experiment_path: d.experimentPath,
    max_runtime: d.maxRuntime,
    split_column: d.splitColumn,
    custom_weights_column: d.customWeightsColumn,
    register_to: d.registerTo,
    holiday_regions: d.holidayRegions,
    timeseries_identifier_columns: d.timeseriesIdentifierColumns,
    prediction_data_path: d.predictionDataPath,
    include_features: d.includeFeatures,
    future_feature_data_path: d.futureFeatureDataPath,
  }));

export const marshalCreateForecastingExperimentResponseSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

export const marshalForecastingExperimentSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
    experimentPageUrl: z.string().optional(),
    state: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
    experiment_page_url: d.experimentPageUrl,
    state: d.state,
  }));

export const marshalGetForecastingExperimentRequestSchema: z.ZodType = z
  .object({
    experimentId: z.string().optional(),
  })
  .transform(d => ({
    experiment_id: d.experimentId,
  }));

/** Converts CreateForecastingExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateForecastingExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateForecastingExperimentRequest): string =>
    jsonBigint.stringify(
      marshalCreateForecastingExperimentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateForecastingExperimentRequest =>
    unmarshalCreateForecastingExperimentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateForecastingExperimentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateForecastingExperimentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateForecastingExperimentResponse): string =>
    jsonBigint.stringify(
      marshalCreateForecastingExperimentResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateForecastingExperimentResponse =>
    unmarshalCreateForecastingExperimentResponseSchema.parse(parseJson(json)),
};

/** Converts ForecastingExperiment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ForecastingExperiment = {
  /** Returns the JSON of the message. */
  toJson: (message: ForecastingExperiment): string =>
    jsonBigint.stringify(marshalForecastingExperimentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ForecastingExperiment =>
    unmarshalForecastingExperimentSchema.parse(parseJson(json)),
};

/** Converts GetForecastingExperimentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetForecastingExperimentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetForecastingExperimentRequest): string =>
    jsonBigint.stringify(
      marshalGetForecastingExperimentRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetForecastingExperimentRequest =>
    unmarshalGetForecastingExperimentRequestSchema.parse(parseJson(json)),
};
