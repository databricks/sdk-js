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

/**
 * An action that a user (with sufficient permissions) could take on an activity or comment.
 *
 * For activities, valid values are:
 * * `APPROVE_TRANSITION_REQUEST`: Approve a transition request
 *
 * * `REJECT_TRANSITION_REQUEST`: Reject a transition request
 *
 * * `CANCEL_TRANSITION_REQUEST`: Cancel (delete) a transition request
 *
 * For comments, valid values are:
 * * `EDIT_COMMENT`: Edit the comment
 *
 * * `DELETE_COMMENT`: Delete the comment
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ActivityAction = {
  /** Approve a transition request. Available to users with sufficient permissions. */
  APPROVE_TRANSITION_REQUEST: 'APPROVE_TRANSITION_REQUEST',
  /** Reject a transition request. Available to users with sufficient permissions. */
  REJECT_TRANSITION_REQUEST: 'REJECT_TRANSITION_REQUEST',
  /** Cancel a transition request. Available to the user who created the request. */
  CANCEL_TRANSITION_REQUEST: 'CANCEL_TRANSITION_REQUEST',
  /** Edit the comment */
  EDIT_COMMENT: 'EDIT_COMMENT',
  /** Delete the comment */
  DELETE_COMMENT: 'DELETE_COMMENT',
} as const;
export type ActivityAction =
  | (typeof ActivityAction)[keyof typeof ActivityAction]
  | (string & {});

/**
 * Type of activity. Valid values are:
 * * `APPLIED_TRANSITION`: User applied the corresponding stage transition.
 *
 * * `REQUESTED_TRANSITION`: User requested the corresponding stage transition.
 *
 * * `CANCELLED_REQUEST`: User cancelled an existing transition request.
 *
 * * `APPROVED_REQUEST`: User approved the corresponding stage transition.
 *
 * * `REJECTED_REQUEST`: User rejected the coressponding stage transition.
 *
 * * `SYSTEM_TRANSITION`: For events performed as a side effect, such as archiving existing model versions in a stage.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ActivityType = {
  /** Indicates that the corresponding stage transition was applied by user. */
  APPLIED_TRANSITION: 'APPLIED_TRANSITION',
  /** Corresponding stage transition was requested by user. */
  REQUESTED_TRANSITION: 'REQUESTED_TRANSITION',
  /** User cancelled an existing request. */
  CANCELLED_REQUEST: 'CANCELLED_REQUEST',
  /** Corresponding transition request was approved by user. */
  APPROVED_REQUEST: 'APPROVED_REQUEST',
  /** Corresponding transition request was rejected by user. */
  REJECTED_REQUEST: 'REJECTED_REQUEST',
  /** User posted a new comment */
  NEW_COMMENT: 'NEW_COMMENT',
  /** Corresponding transition for events such as archiving existing model versions */
  SYSTEM_TRANSITION: 'SYSTEM_TRANSITION',
} as const;
export type ActivityType =
  | (typeof ActivityType)[keyof typeof ActivityType]
  | (string & {});

/**
 * The status of the model version. Valid values are:
 * * `PENDING_REGISTRATION`: Request to register a new model version is pending as server performs background tasks.
 *
 * * `FAILED_REGISTRATION`: Request to register a new model version has failed.
 *
 * * `READY`: Model version is ready for use.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ModelVersionStatus = {
  /** Request to register a new model version is pending as server performs background tasks. */
  PENDING_REGISTRATION: 'PENDING_REGISTRATION',
  /** Request to register a new model version has failed. */
  FAILED_REGISTRATION: 'FAILED_REGISTRATION',
  /** Model version is ready for use. */
  READY: 'READY',
} as const;
export type ModelVersionStatus =
  | (typeof ModelVersionStatus)[keyof typeof ModelVersionStatus]
  | (string & {});

/**
 * Permission level of the requesting user on the object. For what is allowed at each level, see
 * [MLflow Model permissions](https://docs.databricks.com/aws/en/machine-learning/manage-model-lifecycle/workspace-model-registry#permissions).
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PermissionLevel = {
  CAN_MANAGE: 'CAN_MANAGE',
  /** reserved 1;  // IS_OWNER = 1; was DEPRECATED */
  CAN_EDIT: 'CAN_EDIT',
  CAN_READ: 'CAN_READ',
  CAN_MANAGE_STAGING_VERSIONS: 'CAN_MANAGE_STAGING_VERSIONS',
  CAN_MANAGE_PRODUCTION_VERSIONS: 'CAN_MANAGE_PRODUCTION_VERSIONS',
  /**
   * Only applicable to the root ACL path, for which it is the default value if no permissions are
   * set explicitly for the user. It is the default set by the MLflow service and The ACL database
   * does not understand this value.
   */
  CAN_CREATE_REGISTERED_MODEL: 'CAN_CREATE_REGISTERED_MODEL',
} as const;
export type PermissionLevel =
  | (typeof PermissionLevel)[keyof typeof PermissionLevel]
  | (string & {});

/**
 * .. note::
 * Experimental: This entity may change or be removed in a future release without warning.
 * Email subscription types for registry notifications:
 * - `ALL_EVENTS`: Subscribed to all events.
 * - `DEFAULT`: Default subscription type.
 * - `SUBSCRIBED`: Subscribed to notifications.
 * - `UNSUBSCRIBED`: Not subscribed to notifications.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RegistryEmailSubscriptionType = {
  ALL_EVENTS: 'ALL_EVENTS',
  DEFAULT: 'DEFAULT',
  SUBSCRIBED: 'SUBSCRIBED',
  UNSUBSCRIBED: 'UNSUBSCRIBED',
} as const;
export type RegistryEmailSubscriptionType =
  | (typeof RegistryEmailSubscriptionType)[keyof typeof RegistryEmailSubscriptionType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RegistryWebhookEvent = {
  MODEL_VERSION_CREATED: 'MODEL_VERSION_CREATED',
  MODEL_VERSION_TRANSITIONED_STAGE: 'MODEL_VERSION_TRANSITIONED_STAGE',
  TRANSITION_REQUEST_CREATED: 'TRANSITION_REQUEST_CREATED',
  COMMENT_CREATED: 'COMMENT_CREATED',
  REGISTERED_MODEL_CREATED: 'REGISTERED_MODEL_CREATED',
  MODEL_VERSION_TAG_SET: 'MODEL_VERSION_TAG_SET',
  MODEL_VERSION_TRANSITIONED_TO_STAGING:
    'MODEL_VERSION_TRANSITIONED_TO_STAGING',
  MODEL_VERSION_TRANSITIONED_TO_PRODUCTION:
    'MODEL_VERSION_TRANSITIONED_TO_PRODUCTION',
  MODEL_VERSION_TRANSITIONED_TO_ARCHIVED:
    'MODEL_VERSION_TRANSITIONED_TO_ARCHIVED',
  TRANSITION_REQUEST_TO_STAGING_CREATED:
    'TRANSITION_REQUEST_TO_STAGING_CREATED',
  TRANSITION_REQUEST_TO_PRODUCTION_CREATED:
    'TRANSITION_REQUEST_TO_PRODUCTION_CREATED',
  TRANSITION_REQUEST_TO_ARCHIVED_CREATED:
    'TRANSITION_REQUEST_TO_ARCHIVED_CREATED',
} as const;
export type RegistryWebhookEvent =
  | (typeof RegistryWebhookEvent)[keyof typeof RegistryWebhookEvent]
  | (string & {});

/**
 * Enable or disable triggering the webhook, or put the webhook into test mode. The default is `ACTIVE`:
 * * `ACTIVE`: Webhook is triggered when an associated event happens.
 *
 * * `DISABLED`: Webhook is not triggered.
 *
 * * `TEST_MODE`: Webhook can be triggered through the test endpoint, but is not triggered on a real event.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const RegistryWebhookStatus = {
  /** Event and test triggers will be sent. */
  ACTIVE: 'ACTIVE',
  /** No triggers will be sent. */
  DISABLED: 'DISABLED',
  /** Test triggers will be sent, but not actual events. */
  TEST_MODE: 'TEST_MODE',
} as const;
export type RegistryWebhookStatus =
  | (typeof RegistryWebhookStatus)[keyof typeof RegistryWebhookStatus]
  | (string & {});

/**
 * For activities, this contains the activity recorded for the action.
 * For comments, this contains the comment details.
 * For transition requests, this contains the transition request details.
 */
export interface Activity {
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** The username of the user that created the object. */
  userId?: string | undefined;
  activityType?: ActivityType | undefined;
  /** User-provided comment associated with the activity, comment, or transition request. */
  comment?: string | undefined;
  /** Time of the object at last update, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /**
   * Source stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  fromStage?: string | undefined;
  /**
   * Target stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  toStage?: string | undefined;
  /** Comment made by system, for example explaining an activity of type `SYSTEM_TRANSITION`. It usually describes a side effect, such as a version being archived as part of another version's stage transition, and may not be returned for some activity types. */
  systemComment?: string | undefined;
  /** Array of actions on the activity allowed for the current viewer. */
  availableActions?: ActivityAction[] | undefined;
  /** Unique identifier for the object. */
  id?: string | undefined;
}

/** Details required to identify and approve a model version stage transition request. */
export interface ApproveTransitionRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /**
   * Target stage of the transition. Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  stage?: string | undefined;
  /** Specifies whether to archive all current model versions in the target stage. */
  archiveExistingVersions?: boolean | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface ApproveTransitionResponse {
  /** New activity generated as a result of this operation. */
  activity?: Activity | undefined;
}

/**
 * For activities, this contains the activity recorded for the action.
 * For comments, this contains the comment details.
 * For transition requests, this contains the transition request details.
 */
export interface CommentObject {
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** The username of the user that created the object. */
  userId?: string | undefined;
  activityType?: ActivityType | undefined;
  /** User-provided comment associated with the activity, comment, or transition request. */
  comment?: string | undefined;
  /** Time of the object at last update, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /**
   * Source stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  fromStage?: string | undefined;
  /**
   * Target stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  toStage?: string | undefined;
  /** Comment made by system, for example explaining an activity of type `SYSTEM_TRANSITION`. It usually describes a side effect, such as a version being archived as part of another version's stage transition, and may not be returned for some activity types. */
  systemComment?: string | undefined;
  /** Array of actions on the activity allowed for the current viewer. */
  availableActions?: ActivityAction[] | undefined;
  /** Unique identifier for the object. */
  id?: string | undefined;
}

/** Details required to create a comment on a model version. */
export interface CreateCommentRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface CreateCommentResponse {
  /** New comment object */
  comment?: CommentObject | undefined;
}

export interface CreateModelVersionRequest {
  /** Name of the existing registered model to create the version under. */
  name?: string | undefined;
  /**
   * URI of the model artifacts to register, such as the artifact path of an MLflow run or a
   * `models:/<model_name>/<version>` URI of an existing `READY` model version. The registry copies
   * the artifacts asynchronously, so the new version starts in `PENDING_REGISTRATION` status.
   */
  source?: string | undefined;
  /**
   * ID of the MLflow run that produced the model artifacts, if `source` comes from a run in the
   * MLflow tracking server. The ID is at most 32 characters long.
   */
  runId?: string | undefined;
  /** Tags to set on the new model version. */
  tags?: ModelVersionTag[] | undefined;
  /**
   * MLflow run link - this is the exact link of the run that generated this model version,
   * potentially hosted at another instance of MLflow.
   */
  runLink?: string | undefined;
  /** Description of the model version. */
  description?: string | undefined;
}

export interface CreateModelVersionResponse {
  /** The new model version, including the version number that the registry assigned. */
  modelVersion?: ModelVersion | undefined;
}

export interface CreateRegisteredModelRequest {
  /** Register models under this name */
  name?: string | undefined;
  /** Additional metadata for registered model. */
  tags?: RegisteredModelTag[] | undefined;
  /** Optional description for registered model. */
  description?: string | undefined;
}

export interface CreateRegisteredModelResponse {
  registeredModel?: RegisteredModel | undefined;
}

/** Details required to create a registry webhook. */
export interface CreateRegistryWebhookRequest {
  /** If model name is not specified, a registry-wide webhook is created that listens for the specified events across all versions of all registered models. */
  modelName?: string | undefined;
  /**
   * Events that can trigger a registry webhook:
   * * `MODEL_VERSION_CREATED`: A new model version was created for the associated model.
   *
   * * `MODEL_VERSION_TRANSITIONED_STAGE`: A model version’s stage was changed.
   *
   * * `TRANSITION_REQUEST_CREATED`: A user requested a model version’s stage be transitioned.
   *
   * * `COMMENT_CREATED`: A user wrote a comment on a registered model.
   *
   * * `REGISTERED_MODEL_CREATED`: A new registered model was created. This event type can only be specified for a registry-wide webhook, which can be created by not specifying a model name in the create request.
   *
   * * `MODEL_VERSION_TAG_SET`: A user set a tag on the model version.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_STAGING`: A model version was transitioned to staging.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_PRODUCTION`: A model version was transitioned to production.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_ARCHIVED`: A model version was archived.
   *
   * * `TRANSITION_REQUEST_TO_STAGING_CREATED`: A user requested a model version be transitioned to staging.
   *
   * * `TRANSITION_REQUEST_TO_PRODUCTION_CREATED`: A user requested a model version be transitioned to production.
   *
   * * `TRANSITION_REQUEST_TO_ARCHIVED_CREATED`: A user requested a model version be archived.
   */
  events?: RegistryWebhookEvent[] | undefined;
  /** User-specified description for the webhook. */
  description?: string | undefined;
  /**
   * Enable or disable triggering the webhook, or put the webhook into test mode. The default is `ACTIVE`:
   * * `ACTIVE`: Webhook is triggered when an associated event happens.
   *
   * * `DISABLED`: Webhook is not triggered.
   *
   * * `TEST_MODE`: Webhook can be triggered through the test endpoint, but is not triggered on a real event.
   */
  status?: RegistryWebhookStatus | undefined;
  /** External HTTPS URL called on event trigger (by using a POST request). */
  httpUrlSpec?: HttpUrlSpec | undefined;
  /** ID of the job that the webhook runs. */
  jobSpec?: JobSpec | undefined;
}

export interface CreateRegistryWebhookResponse {
  webhook?: RegistryWebhook | undefined;
}

/** Details required to create a model version stage transition request. */
export interface CreateTransitionRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /**
   * Target stage of the transition. Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  stage?: string | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface CreateTransitionResponse {
  /** New activity generated for stage transition request. */
  request?: TransitionRequest | undefined;
}

export interface DeleteCommentRequest {
  /** Unique identifier of an activity */
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteCommentResponse {}

export interface DeleteModelVersionRequest {
  /** Name of the registered model */
  name?: string | undefined;
  /** Model version number */
  version?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteModelVersionResponse {}

export interface DeleteModelVersionTagRequest {
  /** Name of the registered model that the tag was logged under. */
  name?: string | undefined;
  /** Model version number that the tag was logged under. */
  version?: string | undefined;
  /** Name of the tag. The name must be an exact match; wild-card deletion is not supported. Maximum size is 250 bytes. */
  key?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteModelVersionTagResponse {}

export interface DeleteRegisteredModelRequest {
  /** Registered model unique name identifier. */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRegisteredModelResponse {}

export interface DeleteRegisteredModelTagRequest {
  /** Name of the registered model that the tag was logged under. */
  name?: string | undefined;
  /** Name of the tag. The name must be an exact match; wild-card deletion is not supported. Maximum size is 250 bytes. */
  key?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRegisteredModelTagResponse {}

/**
 * .. note::
 * Experimental: This entity may change or be removed in a future release without warning.
 */
export interface DeleteRegistryWebhookRequest {
  /** Webhook ID required to delete a registry webhook. */
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteRegistryWebhookResponse {}

export interface DeleteTransitionRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /**
   * Target stage of the transition request. Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  stage?: string | undefined;
  /** Username of the user who created this request. Of the transition requests matching the specified details, only the one transition created by this user will be deleted. */
  creator?: string | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface DeleteTransitionResponse {
  /** New activity generated as a result of this operation. */
  activity?: Activity | undefined;
}

/** Feature list wrap all the features for a model version */
export interface FeatureList {
  features?: LinkedFeature[] | undefined;
}

export interface GetLatestVersionsResponse {
  /**
   * Latest version models for each requests stage. Only return models with current `READY` status.
   * If no `stages` provided, returns the latest version for each stage, including `"None"`.
   */
  modelVersions?: ModelVersion[] | undefined;
}

export interface GetModelVersionDownloadUriRequest {
  /** Name of the registered model */
  name?: string | undefined;
  /** Model version number */
  version?: string | undefined;
}

export interface GetModelVersionDownloadUriResponse {
  /** URI corresponding to where artifacts for this model version are stored. */
  artifactUri?: string | undefined;
}

export interface GetModelVersionRequest {
  /** Name of the registered model */
  name?: string | undefined;
  /** Model version number */
  version?: string | undefined;
}

export interface GetModelVersionResponse {
  modelVersion?: ModelVersion | undefined;
}

export interface GetRegisteredModelDatabricksRequest {
  /** Registered model unique name identifier. */
  name?: string | undefined;
}

export interface GetRegisteredModelDatabricksResponse {
  registeredModelDatabricks?: RegisteredModelDatabricks | undefined;
}

export interface HttpUrlSpec {
  /** External HTTPS URL called on event trigger (by using a POST request). */
  url?: string | undefined;
  /** Enable/disable SSL certificate validation. Default is true. For self-signed certificates, this field must be false AND the destination server must disable certificate validation as well. For security purposes, it is encouraged to perform secret validation with the HMAC-encoded portion of the payload and acknowledge the risk associated with disabling hostname validation whereby it becomes more likely that requests can be maliciously routed to an unintended host. */
  enableSslVerification?: boolean | undefined;
  /** Shared secret required for HMAC encoding payload. The HMAC-encoded payload will be sent in the header as: { "X-Databricks-Signature": $encoded_payload }. */
  secret?: string | undefined;
  /** Value of the authorization header that should be sent in the request sent by the wehbook. It should be of the form `"<auth type> <credentials>"`. If set to an empty string, no authorization header will be included in the request. */
  authorization?: string | undefined;
}

export interface JobSpec {
  /** ID of the job that the webhook runs. */
  jobId?: string | undefined;
  /** URL of the workspace containing the job that this webhook runs. If not specified, the job’s workspace URL is assumed to be the same as the workspace where the webhook is created. */
  workspaceUrl?: string | undefined;
  /** The personal access token used to authorize webhook's job runs. */
  accessToken?: string | undefined;
}

/** Feature for model version. */
export interface LinkedFeature {
  /** Feature table name */
  featureTableName?: string | undefined;
  /** Feature name */
  featureName?: string | undefined;
  /** Feature table id */
  featureTableId?: string | undefined;
}

export interface ListLatestVersionsRequest {
  /** Registered model unique name identifier. */
  name?: string | undefined;
  /** List of stages. */
  stages?: string[] | undefined;
}

export interface ListRegisteredModelsRequest {
  /** Maximum number of registered models desired. Max threshold is 1000. */
  maxResults?: bigint | undefined;
  /** Pagination token to go to the next page based on a previous query. */
  pageToken?: string | undefined;
}

export interface ListRegisteredModelsResponse {
  registeredModels?: RegisteredModel[] | undefined;
  /** Pagination token to request next page of models for the same query. */
  nextPageToken?: string | undefined;
}

export interface ListRegistryWebhooksRequest {
  /**
   * Registered model name
   * If not specified, all webhooks associated with the specified events are listed, regardless of their associated model.
   */
  modelName?: string | undefined;
  /**
   * Events that trigger the webhook.
   * * `MODEL_VERSION_CREATED`: A new model version was created for the associated model.
   *
   * * `MODEL_VERSION_TRANSITIONED_STAGE`: A model version’s stage was changed.
   *
   * * `TRANSITION_REQUEST_CREATED`: A user requested a model version’s stage be transitioned.
   *
   * * `COMMENT_CREATED`: A user wrote a comment on a registered model.
   *
   * * `REGISTERED_MODEL_CREATED`: A new registered model was created. This event type can only be specified for a registry-wide webhook, which can be created by not specifying a model name in the create request.
   *
   * * `MODEL_VERSION_TAG_SET`: A user set a tag on the model version.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_STAGING`: A model version was transitioned to staging.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_PRODUCTION`: A model version was transitioned to production.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_ARCHIVED`: A model version was archived.
   *
   * * `TRANSITION_REQUEST_TO_STAGING_CREATED`: A user requested a model version be transitioned to staging.
   *
   * * `TRANSITION_REQUEST_TO_PRODUCTION_CREATED`: A user requested a model version be transitioned to production.
   *
   * * `TRANSITION_REQUEST_TO_ARCHIVED_CREATED`: A user requested a model version be archived.
   *
   * If `events` is specified, any webhook with one or more of the specified trigger events is included in the output.
   * If `events` is not specified, webhooks of all event types are included in the output.
   */
  events?: RegistryWebhookEvent[] | undefined;
  /** Token indicating the page of artifact results to fetch */
  pageToken?: string | undefined;
  maxResults?: bigint | undefined;
}

export interface ListRegistryWebhooksResponse {
  /** Array of registry webhooks. */
  webhooks?: RegistryWebhook[] | undefined;
  /** Token that can be used to retrieve the next page of artifact results */
  nextPageToken?: string | undefined;
}

export interface ListTransitionRequest {
  /** Name of the registered model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
}

export interface ListTransitionResponse {
  /** Array of open transition requests. */
  requests?: Activity[] | undefined;
}

/**
 * A version of a registered model in the Workspace Model Registry. Each version points to the
 * model artifacts it was registered from and moves through the stages `None`, `Staging`,
 * `Production` and `Archived`.
 */
export interface ModelVersion {
  /** Name of the registered model that the version belongs to. */
  name?: string | undefined;
  /**
   * Version number of the model version, as a string. Version numbers start at 1 for each
   * registered model.
   */
  version?: string | undefined;
  /** Time when the model version was created, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /**
   * Time when the metadata of the model version was last updated, as a Unix timestamp in
   * milliseconds.
   */
  lastUpdatedTimestamp?: bigint | undefined;
  /** User that created this `model_version`. */
  userId?: string | undefined;
  /**
   * Current stage of the model version. Valid values are `None`, `Staging`, `Production` and
   * `Archived`. A new model version starts in `None`.
   */
  currentStage?: string | undefined;
  /** User-provided description of the model version. */
  description?: string | undefined;
  /**
   * URI of the model artifacts that the model version was registered from, as given in the
   * create request.
   */
  source?: string | undefined;
  /**
   * ID of the MLflow run that produced the model artifacts, if `source` comes from a run in the
   * MLflow tracking server.
   */
  runId?: string | undefined;
  /** Registration status of the model version. The version can be used once the status is `READY`. */
  status?: ModelVersionStatus | undefined;
  /** Details on the current `status`, such as the reason why registration failed. */
  statusMessage?: string | undefined;
  /** Key-value tags attached to the model version. */
  tags?: ModelVersionTag[] | undefined;
  /**
   * URL of the MLflow run that generated the model version, as given in the create request. It is
   * typically set when the run is hosted on a different tracking server than the registry.
   */
  runLink?: string | undefined;
}

export interface ModelVersionDatabricks {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** Time of the object at last update, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** The username of the user that created the object. */
  userId?: string | undefined;
  /**
   * Current stage of the model version. Valid values are `None`, `Staging`, `Production` and
   * `Archived`.
   */
  currentStage?: string | undefined;
  /** User-specified description for the object. */
  description?: string | undefined;
  /** URI that indicates the location of the source model artifacts. This is used when creating the model version. */
  source?: string | undefined;
  /** Unique identifier for the MLflow tracking run associated with the source model artifacts. */
  runId?: string | undefined;
  /** Registration status of the model version. The version can be used once the status is `READY`. */
  status?: ModelVersionStatus | undefined;
  /** Details on the current status, for example why registration failed. */
  statusMessage?: string | undefined;
  /** Open stage transition requests for the model version. */
  openRequests?: Activity[] | undefined;
  /** Permission level of the requesting user on the registered model that the version belongs to. */
  permissionLevel?: PermissionLevel | undefined;
  /** Array of tags that are associated with the model version. */
  tags?: ModelVersionTag[] | undefined;
  /** URL of the run associated with the model artifacts. This field is set at model version creation time only for model versions whose source run is from a tracking server that is different from the registry server. */
  runLink?: string | undefined;
  /**
   * Email Subscription Status: This is the subscription status of the user to the model version
   * Users get subscribed by interacting with the model version.
   */
  emailSubscriptionStatus?: RegistryEmailSubscriptionType | undefined;
  /** Feature lineage of `model_version`. */
  featureList?: FeatureList | undefined;
}

export interface ModelVersionTag {
  /** The tag key. */
  key?: string | undefined;
  /** The tag value. */
  value?: string | undefined;
}

export interface RegisteredModel {
  /** Unique name for the model. */
  name?: string | undefined;
  /** Timestamp recorded when this `registered_model` was created. */
  creationTimestamp?: bigint | undefined;
  /** Timestamp recorded when metadata for this `registered_model` was last updated. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** User that created this `registered_model` */
  userId?: string | undefined;
  /** Description of this `registered_model`. */
  description?: string | undefined;
  /**
   * Collection of latest model versions for each stage.
   * Only contains models with current `READY` status.
   */
  latestVersions?: ModelVersion[] | undefined;
  /** Tags: Additional metadata key-value pairs for this `registered_model`. */
  tags?: RegisteredModelTag[] | undefined;
}

export interface RegisteredModelDatabricks {
  /** Name of the model. */
  name?: string | undefined;
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** Last update time of the object, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** The username of the user that created the object. */
  userId?: string | undefined;
  /** User-specified description for the object. */
  description?: string | undefined;
  /** Array of model versions, each the latest version for its stage. */
  latestVersions?: ModelVersion[] | undefined;
  /** Unique identifier for the object. */
  id?: string | undefined;
  /** Permission level granted for the requesting user on this registered model */
  permissionLevel?: PermissionLevel | undefined;
  /** Array of tags associated with the model. */
  tags?: RegisteredModelTag[] | undefined;
}

/** Tag for a registered model */
export interface RegisteredModelTag {
  /** The tag key. */
  key?: string | undefined;
  /** The tag value. */
  value?: string | undefined;
}

export interface RegistryWebhook {
  /** Webhook ID */
  id?: string | undefined;
  /**
   * Events that can trigger a registry webhook:
   * * `MODEL_VERSION_CREATED`: A new model version was created for the associated model.
   *
   * * `MODEL_VERSION_TRANSITIONED_STAGE`: A model version’s stage was changed.
   *
   * * `TRANSITION_REQUEST_CREATED`: A user requested a model version’s stage be transitioned.
   *
   * * `COMMENT_CREATED`: A user wrote a comment on a registered model.
   *
   * * `REGISTERED_MODEL_CREATED`: A new registered model was created. This event type can only be specified for a registry-wide webhook, which can be created by not specifying a model name in the create request.
   *
   * * `MODEL_VERSION_TAG_SET`: A user set a tag on the model version.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_STAGING`: A model version was transitioned to staging.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_PRODUCTION`: A model version was transitioned to production.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_ARCHIVED`: A model version was archived.
   *
   * * `TRANSITION_REQUEST_TO_STAGING_CREATED`: A user requested a model version be transitioned to staging.
   *
   * * `TRANSITION_REQUEST_TO_PRODUCTION_CREATED`: A user requested a model version be transitioned to production.
   *
   * * `TRANSITION_REQUEST_TO_ARCHIVED_CREATED`: A user requested a model version be archived.
   */
  events?: RegistryWebhookEvent[] | undefined;
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** Time of the object at last update, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /** User-specified description for the webhook. */
  description?: string | undefined;
  status?: RegistryWebhookStatus | undefined;
  httpUrlSpec?: HttpUrlSpec | undefined;
  jobSpec?: JobSpec | undefined;
  /** Name of the model whose events would trigger this webhook. */
  modelName?: string | undefined;
}

/** Details required to identify and reject a model version stage transition request. */
export interface RejectTransitionRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /**
   * Target stage of the transition. Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  stage?: string | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface RejectTransitionResponse {
  /** New activity generated as a result of this operation. */
  activity?: Activity | undefined;
}

export interface RenameRegisteredModelRequest {
  /** Registered model unique name identifier. */
  name?: string | undefined;
  /** If provided, updates the name for this `registered_model`. */
  newName?: string | undefined;
}

export interface RenameRegisteredModelResponse {
  registeredModel?: RegisteredModel | undefined;
}

export interface SearchModelVersionsRequest {
  /**
   * Filter condition on `name`, `run_id`, `source` or `tags.<key>`. The filter must constrain at
   * least one of `name`, `run_id` or `source`. Conditions use `=`, `!=`, `LIKE` or `ILIKE`, and
   * `run_id` also supports `IN`. String values are wrapped in single quotes, and several
   * conditions can be combined with `AND`.
   */
  filter?: string | undefined;
  /** Maximum number of models desired. Max threshold is 10K. */
  maxResults?: bigint | undefined;
  /**
   * Columns to order the results by, each given as `name`, `version`, `current_stage` or
   * `last_updated_timestamp` with an optional `ASC` or `DESC` suffix, where `ASC` is the default.
   * Tiebreaks are done by latest stage transition timestamp, followed by name ASC, followed by
   * version DESC.
   */
  orderBy?: string[] | undefined;
  /** Pagination token to go to next page based on previous search query. */
  pageToken?: string | undefined;
}

export interface SearchModelVersionsResponse {
  /** Model versions that match the search filter. */
  modelVersions?: ModelVersion[] | undefined;
  /** Pagination token to request next page of models for the same search query. */
  nextPageToken?: string | undefined;
}

export interface SearchRegisteredModelsRequest {
  /**
   * String filter condition, like "name LIKE 'my-model-name'".
   * Interpreted in the backend automatically as "name LIKE '%my-model-name%'".
   * Single boolean condition, with string values wrapped in single quotes.
   */
  filter?: string | undefined;
  /** Maximum number of models desired. Default is 100. Max threshold is 1000. */
  maxResults?: bigint | undefined;
  /**
   * List of columns for ordering search results, which can include model name and last updated
   * timestamp with an optional "DESC" or "ASC" annotation, where "ASC" is the default.
   * Tiebreaks are done by model name ASC.
   */
  orderBy?: string[] | undefined;
  /** Pagination token to go to the next page based on a previous search query. */
  pageToken?: string | undefined;
}

export interface SearchRegisteredModelsResponse {
  /** Registered Models that match the search criteria. */
  registeredModels?: RegisteredModel[] | undefined;
  /** Pagination token to request the next page of models. */
  nextPageToken?: string | undefined;
}

export interface SetModelVersionTagRequest {
  /** Unique name of the model. */
  name?: string | undefined;
  /** Model version number. */
  version?: string | undefined;
  /**
   * Name of the tag. Maximum size depends on storage backend.
   * If a tag with this name already exists, its preexisting value will be replaced by the specified `value`.
   * All storage backends are guaranteed to support key values up to 250 bytes in size.
   */
  key?: string | undefined;
  /**
   * String value of the tag being logged. Maximum size depends on storage backend.
   * All storage backends are guaranteed to support key values up to 5000 bytes in size.
   */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SetModelVersionTagResponse {}

export interface SetRegisteredModelTagRequest {
  /** Unique name of the model. */
  name?: string | undefined;
  /**
   * Name of the tag. Maximum size depends on storage backend.
   * If a tag with this name already exists, its preexisting value will be replaced by the specified `value`.
   * All storage backends are guaranteed to support key values up to 250 bytes in size.
   */
  key?: string | undefined;
  /**
   * String value of the tag being logged. Maximum size depends on storage backend.
   * All storage backends are guaranteed to support key values up to 5000 bytes in size.
   */
  value?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SetRegisteredModelTagResponse {}

/** Details required to test a registry webhook. */
export interface TestRegistryWebhookRequest {
  /** Webhook ID */
  id?: string | undefined;
  /** If `event` is specified, the test trigger uses the specified event. If `event` is not specified, the test trigger uses a randomly chosen event associated with the webhook. */
  event?: RegistryWebhookEvent | undefined;
}

export interface TestRegistryWebhookResponse {
  /** Status code returned by the webhook URL */
  statusCode?: number | undefined;
  /** Body of the response from the webhook URL */
  body?: string | undefined;
}

/** Details required to transition a model version's stage. */
export interface TransitionModelVersionStageDatabricksRequest {
  /** Name of the model. */
  name?: string | undefined;
  /** Version of the model. */
  version?: string | undefined;
  /**
   * Target stage of the transition. Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  stage?: string | undefined;
  /** Specifies whether to archive all current model versions in the target stage. */
  archiveExistingVersions?: boolean | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface TransitionModelVersionStageDatabricksResponse {
  /** Updated model version */
  modelVersionDatabricks?: ModelVersionDatabricks | undefined;
}

/**
 * For activities, this contains the activity recorded for the action.
 * For comments, this contains the comment details.
 * For transition requests, this contains the transition request details.
 */
export interface TransitionRequest {
  /** Creation time of the object, as a Unix timestamp in milliseconds. */
  creationTimestamp?: bigint | undefined;
  /** The username of the user that created the object. */
  userId?: string | undefined;
  activityType?: ActivityType | undefined;
  /** User-provided comment associated with the activity, comment, or transition request. */
  comment?: string | undefined;
  /** Time of the object at last update, as a Unix timestamp in milliseconds. */
  lastUpdatedTimestamp?: bigint | undefined;
  /**
   * Source stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  fromStage?: string | undefined;
  /**
   * Target stage of the transition (if the activity is stage transition related). Valid values are:
   *
   * * `None`: The initial stage of a model version.
   *
   * * `Staging`: Staging or pre-production stage.
   *
   * * `Production`: Production stage.
   *
   * * `Archived`: Archived stage.
   */
  toStage?: string | undefined;
  /** Comment made by system, for example explaining an activity of type `SYSTEM_TRANSITION`. It usually describes a side effect, such as a version being archived as part of another version's stage transition, and may not be returned for some activity types. */
  systemComment?: string | undefined;
  /** Array of actions on the activity allowed for the current viewer. */
  availableActions?: ActivityAction[] | undefined;
  /** Unique identifier for the object. */
  id?: string | undefined;
}

/** Details required to edit a comment on a model version. */
export interface UpdateCommentRequest {
  /** Unique identifier of an activity */
  id?: string | undefined;
  /** User-provided comment on the action. */
  comment?: string | undefined;
}

export interface UpdateCommentResponse {
  /** Updated comment object */
  comment?: CommentObject | undefined;
}

export interface UpdateModelVersionRequest {
  /** Name of the registered model */
  name?: string | undefined;
  /** Model version number */
  version?: string | undefined;
  /** New description for the model version. */
  description?: string | undefined;
}

export interface UpdateModelVersionResponse {
  /** The updated model version. */
  modelVersion?: ModelVersion | undefined;
}

export interface UpdateRegisteredModelRequest {
  /** Registered model unique name identifier. */
  name?: string | undefined;
  /** If provided, updates the description for this `registered_model`. */
  description?: string | undefined;
}

export interface UpdateRegisteredModelResponse {
  registeredModel?: RegisteredModel | undefined;
}

/** Details required to update a registry webhook. Only the fields that need to be updated should be specified, and both `http_url_spec` and `job_spec` should not be specified in the same request. */
export interface UpdateRegistryWebhookRequest {
  /** Webhook ID */
  id?: string | undefined;
  /**
   * Events that can trigger a registry webhook:
   * * `MODEL_VERSION_CREATED`: A new model version was created for the associated model.
   *
   * * `MODEL_VERSION_TRANSITIONED_STAGE`: A model version’s stage was changed.
   *
   * * `TRANSITION_REQUEST_CREATED`: A user requested a model version’s stage be transitioned.
   *
   * * `COMMENT_CREATED`: A user wrote a comment on a registered model.
   *
   * * `REGISTERED_MODEL_CREATED`: A new registered model was created. This event type can only be specified for a registry-wide webhook, which can be created by not specifying a model name in the create request.
   *
   * * `MODEL_VERSION_TAG_SET`: A user set a tag on the model version.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_STAGING`: A model version was transitioned to staging.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_PRODUCTION`: A model version was transitioned to production.
   *
   * * `MODEL_VERSION_TRANSITIONED_TO_ARCHIVED`: A model version was archived.
   *
   * * `TRANSITION_REQUEST_TO_STAGING_CREATED`: A user requested a model version be transitioned to staging.
   *
   * * `TRANSITION_REQUEST_TO_PRODUCTION_CREATED`: A user requested a model version be transitioned to production.
   *
   * * `TRANSITION_REQUEST_TO_ARCHIVED_CREATED`: A user requested a model version be archived.
   */
  events?: RegistryWebhookEvent[] | undefined;
  /** User-specified description for the webhook. */
  description?: string | undefined;
  status?: RegistryWebhookStatus | undefined;
  httpUrlSpec?: HttpUrlSpec | undefined;
  jobSpec?: JobSpec | undefined;
}

export interface UpdateRegistryWebhookResponse {
  webhook?: RegistryWebhook | undefined;
}

export const unmarshalActivitySchema: z.ZodType<Activity> = z
  .object({
    creation_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    activity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    from_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    to_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    system_comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    available_actions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    creationTimestamp: d.creation_timestamp,
    userId: d.user_id,
    activityType: d.activity_type,
    comment: d.comment,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    fromStage: d.from_stage,
    toStage: d.to_stage,
    systemComment: d.system_comment,
    availableActions: d.available_actions,
    id: d.id,
  }));

export const unmarshalApproveTransitionRequestSchema: z.ZodType<ApproveTransitionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      archive_existing_versions: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      stage: d.stage,
      archiveExistingVersions: d.archive_existing_versions,
      comment: d.comment,
    }));

export const unmarshalApproveTransitionResponseSchema: z.ZodType<ApproveTransitionResponse> =
  z
    .object({
      activity: z
        .lazy(() => unmarshalActivitySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      activity: d.activity,
    }));

export const unmarshalCommentObjectSchema: z.ZodType<CommentObject> = z
  .object({
    creation_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    activity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    from_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    to_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    system_comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    available_actions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    creationTimestamp: d.creation_timestamp,
    userId: d.user_id,
    activityType: d.activity_type,
    comment: d.comment,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    fromStage: d.from_stage,
    toStage: d.to_stage,
    systemComment: d.system_comment,
    availableActions: d.available_actions,
    id: d.id,
  }));

export const unmarshalCreateCommentRequestSchema: z.ZodType<CreateCommentRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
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
      version: d.version,
      comment: d.comment,
    }));

export const unmarshalCreateCommentResponseSchema: z.ZodType<CreateCommentResponse> =
  z
    .object({
      comment: z
        .lazy(() => unmarshalCommentObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      comment: d.comment,
    }));

export const unmarshalCreateModelVersionRequestSchema: z.ZodType<CreateModelVersionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalModelVersionTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      run_link: z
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
      source: d.source,
      runId: d.run_id,
      tags: d.tags,
      runLink: d.run_link,
      description: d.description,
    }));

export const unmarshalCreateModelVersionResponseSchema: z.ZodType<CreateModelVersionResponse> =
  z
    .object({
      model_version: z
        .lazy(() => unmarshalModelVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersion: d.model_version,
    }));

export const unmarshalCreateRegisteredModelRequestSchema: z.ZodType<CreateRegisteredModelRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalRegisteredModelTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      tags: d.tags,
      description: d.description,
    }));

export const unmarshalCreateRegisteredModelResponseSchema: z.ZodType<CreateRegisteredModelResponse> =
  z
    .object({
      registered_model: z
        .lazy(() => unmarshalRegisteredModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModel: d.registered_model,
    }));

export const unmarshalCreateRegistryWebhookRequestSchema: z.ZodType<CreateRegistryWebhookRequest> =
  z
    .object({
      model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      events: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      http_url_spec: z
        .lazy(() => unmarshalHttpUrlSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      job_spec: z
        .lazy(() => unmarshalJobSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelName: d.model_name,
      events: d.events,
      description: d.description,
      status: d.status,
      httpUrlSpec: d.http_url_spec,
      jobSpec: d.job_spec,
    }));

export const unmarshalCreateRegistryWebhookResponseSchema: z.ZodType<CreateRegistryWebhookResponse> =
  z
    .object({
      webhook: z
        .lazy(() => unmarshalRegistryWebhookSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      webhook: d.webhook,
    }));

export const unmarshalCreateTransitionRequestSchema: z.ZodType<CreateTransitionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stage: z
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
      version: d.version,
      stage: d.stage,
      comment: d.comment,
    }));

export const unmarshalCreateTransitionResponseSchema: z.ZodType<CreateTransitionResponse> =
  z
    .object({
      request: z
        .lazy(() => unmarshalTransitionRequestSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      request: d.request,
    }));

export const unmarshalDeleteCommentRequestSchema: z.ZodType<DeleteCommentRequest> =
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

export const unmarshalDeleteCommentResponseSchema: z.ZodType<DeleteCommentResponse> =
  z.object({});

export const unmarshalDeleteModelVersionRequestSchema: z.ZodType<DeleteModelVersionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
    }));

export const unmarshalDeleteModelVersionResponseSchema: z.ZodType<DeleteModelVersionResponse> =
  z.object({});

export const unmarshalDeleteModelVersionTagRequestSchema: z.ZodType<DeleteModelVersionTagRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      key: d.key,
    }));

export const unmarshalDeleteModelVersionTagResponseSchema: z.ZodType<DeleteModelVersionTagResponse> =
  z.object({});

export const unmarshalDeleteRegisteredModelRequestSchema: z.ZodType<DeleteRegisteredModelRequest> =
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

export const unmarshalDeleteRegisteredModelResponseSchema: z.ZodType<DeleteRegisteredModelResponse> =
  z.object({});

export const unmarshalDeleteRegisteredModelTagRequestSchema: z.ZodType<DeleteRegisteredModelTagRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      key: d.key,
    }));

export const unmarshalDeleteRegisteredModelTagResponseSchema: z.ZodType<DeleteRegisteredModelTagResponse> =
  z.object({});

export const unmarshalDeleteRegistryWebhookRequestSchema: z.ZodType<DeleteRegistryWebhookRequest> =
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

export const unmarshalDeleteRegistryWebhookResponseSchema: z.ZodType<DeleteRegistryWebhookResponse> =
  z.object({});

export const unmarshalDeleteTransitionRequestSchema: z.ZodType<DeleteTransitionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator: z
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
      version: d.version,
      stage: d.stage,
      creator: d.creator,
      comment: d.comment,
    }));

export const unmarshalDeleteTransitionResponseSchema: z.ZodType<DeleteTransitionResponse> =
  z
    .object({
      activity: z
        .lazy(() => unmarshalActivitySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      activity: d.activity,
    }));

export const unmarshalFeatureListSchema: z.ZodType<FeatureList> = z
  .object({
    features: z
      .array(z.lazy(() => unmarshalLinkedFeatureSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    features: d.features,
  }));

export const unmarshalGetLatestVersionsResponseSchema: z.ZodType<GetLatestVersionsResponse> =
  z
    .object({
      model_versions: z
        .array(z.lazy(() => unmarshalModelVersionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersions: d.model_versions,
    }));

export const unmarshalGetModelVersionDownloadUriRequestSchema: z.ZodType<GetModelVersionDownloadUriRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
    }));

export const unmarshalGetModelVersionDownloadUriResponseSchema: z.ZodType<GetModelVersionDownloadUriResponse> =
  z
    .object({
      artifact_uri: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      artifactUri: d.artifact_uri,
    }));

export const unmarshalGetModelVersionRequestSchema: z.ZodType<GetModelVersionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
    }));

export const unmarshalGetModelVersionResponseSchema: z.ZodType<GetModelVersionResponse> =
  z
    .object({
      model_version: z
        .lazy(() => unmarshalModelVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersion: d.model_version,
    }));

export const unmarshalGetRegisteredModelDatabricksRequestSchema: z.ZodType<GetRegisteredModelDatabricksRequest> =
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

export const unmarshalGetRegisteredModelDatabricksResponseSchema: z.ZodType<GetRegisteredModelDatabricksResponse> =
  z
    .object({
      registered_model_databricks: z
        .lazy(() => unmarshalRegisteredModelDatabricksSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModelDatabricks: d.registered_model_databricks,
    }));

export const unmarshalHttpUrlSpecSchema: z.ZodType<HttpUrlSpec> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_ssl_verification: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    secret: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    authorization: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    enableSslVerification: d.enable_ssl_verification,
    secret: d.secret,
    authorization: d.authorization,
  }));

export const unmarshalJobSpecSchema: z.ZodType<JobSpec> = z
  .object({
    job_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    workspace_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    access_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    jobId: d.job_id,
    workspaceUrl: d.workspace_url,
    accessToken: d.access_token,
  }));

export const unmarshalLinkedFeatureSchema: z.ZodType<LinkedFeature> = z
  .object({
    feature_table_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    feature_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    feature_table_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    featureTableName: d.feature_table_name,
    featureName: d.feature_name,
    featureTableId: d.feature_table_id,
  }));

export const unmarshalListLatestVersionsRequestSchema: z.ZodType<ListLatestVersionsRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stages: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      stages: d.stages,
    }));

export const unmarshalListRegisteredModelsRequestSchema: z.ZodType<ListRegisteredModelsRequest> =
  z
    .object({
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListRegisteredModelsResponseSchema: z.ZodType<ListRegisteredModelsResponse> =
  z
    .object({
      registered_models: z
        .array(z.lazy(() => unmarshalRegisteredModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModels: d.registered_models,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListRegistryWebhooksRequestSchema: z.ZodType<ListRegistryWebhooksRequest> =
  z
    .object({
      model_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      events: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelName: d.model_name,
      events: d.events,
      pageToken: d.page_token,
      maxResults: d.max_results,
    }));

export const unmarshalListRegistryWebhooksResponseSchema: z.ZodType<ListRegistryWebhooksResponse> =
  z
    .object({
      webhooks: z
        .array(z.lazy(() => unmarshalRegistryWebhookSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      webhooks: d.webhooks,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListTransitionRequestSchema: z.ZodType<ListTransitionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
    }));

export const unmarshalListTransitionResponseSchema: z.ZodType<ListTransitionResponse> =
  z
    .object({
      requests: z
        .array(z.lazy(() => unmarshalActivitySchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      requests: d.requests,
    }));

export const unmarshalModelVersionSchema: z.ZodType<ModelVersion> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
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
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    current_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    run_id: z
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
    tags: z
      .array(z.lazy(() => unmarshalModelVersionTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
    run_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    creationTimestamp: d.creation_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    userId: d.user_id,
    currentStage: d.current_stage,
    description: d.description,
    source: d.source,
    runId: d.run_id,
    status: d.status,
    statusMessage: d.status_message,
    tags: d.tags,
    runLink: d.run_link,
  }));

export const unmarshalModelVersionDatabricksSchema: z.ZodType<ModelVersionDatabricks> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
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
      user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      current_stage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      source: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      run_id: z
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
      open_requests: z
        .array(z.lazy(() => unmarshalActivitySchema))
        .nullish()
        .transform(v => v ?? undefined),
      permission_level: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .array(z.lazy(() => unmarshalModelVersionTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
      run_link: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      email_subscription_status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      feature_list: z
        .lazy(() => unmarshalFeatureListSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      creationTimestamp: d.creation_timestamp,
      lastUpdatedTimestamp: d.last_updated_timestamp,
      userId: d.user_id,
      currentStage: d.current_stage,
      description: d.description,
      source: d.source,
      runId: d.run_id,
      status: d.status,
      statusMessage: d.status_message,
      openRequests: d.open_requests,
      permissionLevel: d.permission_level,
      tags: d.tags,
      runLink: d.run_link,
      emailSubscriptionStatus: d.email_subscription_status,
      featureList: d.feature_list,
    }));

export const unmarshalModelVersionTagSchema: z.ZodType<ModelVersionTag> = z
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

export const unmarshalRegisteredModelSchema: z.ZodType<RegisteredModel> = z
  .object({
    name: z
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
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    latest_versions: z
      .array(z.lazy(() => unmarshalModelVersionSchema))
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalRegisteredModelTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    creationTimestamp: d.creation_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    userId: d.user_id,
    description: d.description,
    latestVersions: d.latest_versions,
    tags: d.tags,
  }));

export const unmarshalRegisteredModelDatabricksSchema: z.ZodType<RegisteredModelDatabricks> =
  z
    .object({
      name: z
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
      user_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      latest_versions: z
        .array(z.lazy(() => unmarshalModelVersionSchema))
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
        .array(z.lazy(() => unmarshalRegisteredModelTagSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      creationTimestamp: d.creation_timestamp,
      lastUpdatedTimestamp: d.last_updated_timestamp,
      userId: d.user_id,
      description: d.description,
      latestVersions: d.latest_versions,
      id: d.id,
      permissionLevel: d.permission_level,
      tags: d.tags,
    }));

export const unmarshalRegisteredModelTagSchema: z.ZodType<RegisteredModelTag> =
  z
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

export const unmarshalRegistryWebhookSchema: z.ZodType<RegistryWebhook> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    events: z
      .array(z.string())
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
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    http_url_spec: z
      .lazy(() => unmarshalHttpUrlSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    job_spec: z
      .lazy(() => unmarshalJobSpecSchema)
      .nullish()
      .transform(v => v ?? undefined),
    model_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    events: d.events,
    creationTimestamp: d.creation_timestamp,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    description: d.description,
    status: d.status,
    httpUrlSpec: d.http_url_spec,
    jobSpec: d.job_spec,
    modelName: d.model_name,
  }));

export const unmarshalRejectTransitionRequestSchema: z.ZodType<RejectTransitionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stage: z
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
      version: d.version,
      stage: d.stage,
      comment: d.comment,
    }));

export const unmarshalRejectTransitionResponseSchema: z.ZodType<RejectTransitionResponse> =
  z
    .object({
      activity: z
        .lazy(() => unmarshalActivitySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      activity: d.activity,
    }));

export const unmarshalRenameRegisteredModelRequestSchema: z.ZodType<RenameRegisteredModelRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      new_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      newName: d.new_name,
    }));

export const unmarshalRenameRegisteredModelResponseSchema: z.ZodType<RenameRegisteredModelResponse> =
  z
    .object({
      registered_model: z
        .lazy(() => unmarshalRegisteredModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModel: d.registered_model,
    }));

export const unmarshalSearchModelVersionsRequestSchema: z.ZodType<SearchModelVersionsRequest> =
  z
    .object({
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filter: d.filter,
      maxResults: d.max_results,
      orderBy: d.order_by,
      pageToken: d.page_token,
    }));

export const unmarshalSearchModelVersionsResponseSchema: z.ZodType<SearchModelVersionsResponse> =
  z
    .object({
      model_versions: z
        .array(z.lazy(() => unmarshalModelVersionSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersions: d.model_versions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSearchRegisteredModelsRequestSchema: z.ZodType<SearchRegisteredModelsRequest> =
  z
    .object({
      filter: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      order_by: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filter: d.filter,
      maxResults: d.max_results,
      orderBy: d.order_by,
      pageToken: d.page_token,
    }));

export const unmarshalSearchRegisteredModelsResponseSchema: z.ZodType<SearchRegisteredModelsResponse> =
  z
    .object({
      registered_models: z
        .array(z.lazy(() => unmarshalRegisteredModelSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModels: d.registered_models,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalSetModelVersionTagRequestSchema: z.ZodType<SetModelVersionTagRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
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
      name: d.name,
      version: d.version,
      key: d.key,
      value: d.value,
    }));

export const unmarshalSetModelVersionTagResponseSchema: z.ZodType<SetModelVersionTagResponse> =
  z.object({});

export const unmarshalSetRegisteredModelTagRequestSchema: z.ZodType<SetRegisteredModelTagRequest> =
  z
    .object({
      name: z
        .string()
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
      name: d.name,
      key: d.key,
      value: d.value,
    }));

export const unmarshalSetRegisteredModelTagResponseSchema: z.ZodType<SetRegisteredModelTagResponse> =
  z.object({});

export const unmarshalTestRegistryWebhookRequestSchema: z.ZodType<TestRegistryWebhookRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      event: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      event: d.event,
    }));

export const unmarshalTestRegistryWebhookResponseSchema: z.ZodType<TestRegistryWebhookResponse> =
  z
    .object({
      status_code: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      body: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      statusCode: d.status_code,
      body: d.body,
    }));

export const unmarshalTransitionModelVersionStageDatabricksRequestSchema: z.ZodType<TransitionModelVersionStageDatabricksRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      stage: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      archive_existing_versions: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      stage: d.stage,
      archiveExistingVersions: d.archive_existing_versions,
      comment: d.comment,
    }));

export const unmarshalTransitionModelVersionStageDatabricksResponseSchema: z.ZodType<TransitionModelVersionStageDatabricksResponse> =
  z
    .object({
      model_version_databricks: z
        .lazy(() => unmarshalModelVersionDatabricksSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersionDatabricks: d.model_version_databricks,
    }));

export const unmarshalTransitionRequestSchema: z.ZodType<TransitionRequest> = z
  .object({
    creation_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    user_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    activity_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_updated_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    from_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    to_stage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    system_comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    available_actions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    creationTimestamp: d.creation_timestamp,
    userId: d.user_id,
    activityType: d.activity_type,
    comment: d.comment,
    lastUpdatedTimestamp: d.last_updated_timestamp,
    fromStage: d.from_stage,
    toStage: d.to_stage,
    systemComment: d.system_comment,
    availableActions: d.available_actions,
    id: d.id,
  }));

export const unmarshalUpdateCommentRequestSchema: z.ZodType<UpdateCommentRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      comment: d.comment,
    }));

export const unmarshalUpdateCommentResponseSchema: z.ZodType<UpdateCommentResponse> =
  z
    .object({
      comment: z
        .lazy(() => unmarshalCommentObjectSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      comment: d.comment,
    }));

export const unmarshalUpdateModelVersionRequestSchema: z.ZodType<UpdateModelVersionRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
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
      version: d.version,
      description: d.description,
    }));

export const unmarshalUpdateModelVersionResponseSchema: z.ZodType<UpdateModelVersionResponse> =
  z
    .object({
      model_version: z
        .lazy(() => unmarshalModelVersionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      modelVersion: d.model_version,
    }));

export const unmarshalUpdateRegisteredModelRequestSchema: z.ZodType<UpdateRegisteredModelRequest> =
  z
    .object({
      name: z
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
      description: d.description,
    }));

export const unmarshalUpdateRegisteredModelResponseSchema: z.ZodType<UpdateRegisteredModelResponse> =
  z
    .object({
      registered_model: z
        .lazy(() => unmarshalRegisteredModelSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      registeredModel: d.registered_model,
    }));

export const unmarshalUpdateRegistryWebhookRequestSchema: z.ZodType<UpdateRegistryWebhookRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      events: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      http_url_spec: z
        .lazy(() => unmarshalHttpUrlSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      job_spec: z
        .lazy(() => unmarshalJobSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      events: d.events,
      description: d.description,
      status: d.status,
      httpUrlSpec: d.http_url_spec,
      jobSpec: d.job_spec,
    }));

export const unmarshalUpdateRegistryWebhookResponseSchema: z.ZodType<UpdateRegistryWebhookResponse> =
  z
    .object({
      webhook: z
        .lazy(() => unmarshalRegistryWebhookSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      webhook: d.webhook,
    }));

export const marshalActivitySchema: z.ZodType = z
  .object({
    creationTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    activityType: z.string().optional(),
    comment: z.string().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    fromStage: z.string().optional(),
    toStage: z.string().optional(),
    systemComment: z.string().optional(),
    availableActions: z.array(z.string()).optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    creation_timestamp: d.creationTimestamp,
    user_id: d.userId,
    activity_type: d.activityType,
    comment: d.comment,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    from_stage: d.fromStage,
    to_stage: d.toStage,
    system_comment: d.systemComment,
    available_actions: d.availableActions,
    id: d.id,
  }));

export const marshalApproveTransitionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    stage: z.string().optional(),
    archiveExistingVersions: z.boolean().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    stage: d.stage,
    archive_existing_versions: d.archiveExistingVersions,
    comment: d.comment,
  }));

export const marshalApproveTransitionResponseSchema: z.ZodType = z
  .object({
    activity: z.lazy(() => marshalActivitySchema).optional(),
  })
  .transform(d => ({
    activity: d.activity,
  }));

export const marshalCommentObjectSchema: z.ZodType = z
  .object({
    creationTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    activityType: z.string().optional(),
    comment: z.string().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    fromStage: z.string().optional(),
    toStage: z.string().optional(),
    systemComment: z.string().optional(),
    availableActions: z.array(z.string()).optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    creation_timestamp: d.creationTimestamp,
    user_id: d.userId,
    activity_type: d.activityType,
    comment: d.comment,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    from_stage: d.fromStage,
    to_stage: d.toStage,
    system_comment: d.systemComment,
    available_actions: d.availableActions,
    id: d.id,
  }));

export const marshalCreateCommentRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    comment: d.comment,
  }));

export const marshalCreateCommentResponseSchema: z.ZodType = z
  .object({
    comment: z.lazy(() => marshalCommentObjectSchema).optional(),
  })
  .transform(d => ({
    comment: d.comment,
  }));

export const marshalCreateModelVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    source: z.string().optional(),
    runId: z.string().optional(),
    tags: z.array(z.lazy(() => marshalModelVersionTagSchema)).optional(),
    runLink: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    source: d.source,
    run_id: d.runId,
    tags: d.tags,
    run_link: d.runLink,
    description: d.description,
  }));

export const marshalCreateModelVersionResponseSchema: z.ZodType = z
  .object({
    modelVersion: z.lazy(() => marshalModelVersionSchema).optional(),
  })
  .transform(d => ({
    model_version: d.modelVersion,
  }));

export const marshalCreateRegisteredModelRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    tags: z.array(z.lazy(() => marshalRegisteredModelTagSchema)).optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    tags: d.tags,
    description: d.description,
  }));

export const marshalCreateRegisteredModelResponseSchema: z.ZodType = z
  .object({
    registeredModel: z.lazy(() => marshalRegisteredModelSchema).optional(),
  })
  .transform(d => ({
    registered_model: d.registeredModel,
  }));

export const marshalCreateRegistryWebhookRequestSchema: z.ZodType = z
  .object({
    modelName: z.string().optional(),
    events: z.array(z.string()).optional(),
    description: z.string().optional(),
    status: z.string().optional(),
    httpUrlSpec: z.lazy(() => marshalHttpUrlSpecSchema).optional(),
    jobSpec: z.lazy(() => marshalJobSpecSchema).optional(),
  })
  .transform(d => ({
    model_name: d.modelName,
    events: d.events,
    description: d.description,
    status: d.status,
    http_url_spec: d.httpUrlSpec,
    job_spec: d.jobSpec,
  }));

export const marshalCreateRegistryWebhookResponseSchema: z.ZodType = z
  .object({
    webhook: z.lazy(() => marshalRegistryWebhookSchema).optional(),
  })
  .transform(d => ({
    webhook: d.webhook,
  }));

export const marshalCreateTransitionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    stage: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    stage: d.stage,
    comment: d.comment,
  }));

export const marshalCreateTransitionResponseSchema: z.ZodType = z
  .object({
    request: z.lazy(() => marshalTransitionRequestSchema).optional(),
  })
  .transform(d => ({
    request: d.request,
  }));

export const marshalDeleteCommentRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteCommentResponseSchema: z.ZodType = z.object({});

export const marshalDeleteModelVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
  }));

export const marshalDeleteModelVersionResponseSchema: z.ZodType = z.object({});

export const marshalDeleteModelVersionTagRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    key: d.key,
  }));

export const marshalDeleteModelVersionTagResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteRegisteredModelRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalDeleteRegisteredModelResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteRegisteredModelTagRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    key: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    key: d.key,
  }));

export const marshalDeleteRegisteredModelTagResponseSchema: z.ZodType =
  z.object({});

export const marshalDeleteRegistryWebhookRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteRegistryWebhookResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteTransitionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    stage: z.string().optional(),
    creator: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    stage: d.stage,
    creator: d.creator,
    comment: d.comment,
  }));

export const marshalDeleteTransitionResponseSchema: z.ZodType = z
  .object({
    activity: z.lazy(() => marshalActivitySchema).optional(),
  })
  .transform(d => ({
    activity: d.activity,
  }));

export const marshalFeatureListSchema: z.ZodType = z
  .object({
    features: z.array(z.lazy(() => marshalLinkedFeatureSchema)).optional(),
  })
  .transform(d => ({
    features: d.features,
  }));

export const marshalGetLatestVersionsResponseSchema: z.ZodType = z
  .object({
    modelVersions: z.array(z.lazy(() => marshalModelVersionSchema)).optional(),
  })
  .transform(d => ({
    model_versions: d.modelVersions,
  }));

export const marshalGetModelVersionDownloadUriRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
  }));

export const marshalGetModelVersionDownloadUriResponseSchema: z.ZodType = z
  .object({
    artifactUri: z.string().optional(),
  })
  .transform(d => ({
    artifact_uri: d.artifactUri,
  }));

export const marshalGetModelVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
  }));

export const marshalGetModelVersionResponseSchema: z.ZodType = z
  .object({
    modelVersion: z.lazy(() => marshalModelVersionSchema).optional(),
  })
  .transform(d => ({
    model_version: d.modelVersion,
  }));

export const marshalGetRegisteredModelDatabricksRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalGetRegisteredModelDatabricksResponseSchema: z.ZodType = z
  .object({
    registeredModelDatabricks: z
      .lazy(() => marshalRegisteredModelDatabricksSchema)
      .optional(),
  })
  .transform(d => ({
    registered_model_databricks: d.registeredModelDatabricks,
  }));

export const marshalHttpUrlSpecSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    enableSslVerification: z.boolean().optional(),
    secret: z.string().optional(),
    authorization: z.string().optional(),
  })
  .transform(d => ({
    url: d.url,
    enable_ssl_verification: d.enableSslVerification,
    secret: d.secret,
    authorization: d.authorization,
  }));

export const marshalJobSpecSchema: z.ZodType = z
  .object({
    jobId: z.string().optional(),
    workspaceUrl: z.string().optional(),
    accessToken: z.string().optional(),
  })
  .transform(d => ({
    job_id: d.jobId,
    workspace_url: d.workspaceUrl,
    access_token: d.accessToken,
  }));

export const marshalLinkedFeatureSchema: z.ZodType = z
  .object({
    featureTableName: z.string().optional(),
    featureName: z.string().optional(),
    featureTableId: z.string().optional(),
  })
  .transform(d => ({
    feature_table_name: d.featureTableName,
    feature_name: d.featureName,
    feature_table_id: d.featureTableId,
  }));

export const marshalListLatestVersionsRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    stages: z.array(z.string()).optional(),
  })
  .transform(d => ({
    name: d.name,
    stages: d.stages,
  }));

export const marshalListRegisteredModelsRequestSchema: z.ZodType = z
  .object({
    maxResults: z.bigint().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListRegisteredModelsResponseSchema: z.ZodType = z
  .object({
    registeredModels: z
      .array(z.lazy(() => marshalRegisteredModelSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    registered_models: d.registeredModels,
    next_page_token: d.nextPageToken,
  }));

export const marshalListRegistryWebhooksRequestSchema: z.ZodType = z
  .object({
    modelName: z.string().optional(),
    events: z.array(z.string()).optional(),
    pageToken: z.string().optional(),
    maxResults: z.bigint().optional(),
  })
  .transform(d => ({
    model_name: d.modelName,
    events: d.events,
    page_token: d.pageToken,
    max_results: d.maxResults,
  }));

export const marshalListRegistryWebhooksResponseSchema: z.ZodType = z
  .object({
    webhooks: z.array(z.lazy(() => marshalRegistryWebhookSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    webhooks: d.webhooks,
    next_page_token: d.nextPageToken,
  }));

export const marshalListTransitionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
  }));

export const marshalListTransitionResponseSchema: z.ZodType = z
  .object({
    requests: z.array(z.lazy(() => marshalActivitySchema)).optional(),
  })
  .transform(d => ({
    requests: d.requests,
  }));

export const marshalModelVersionSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    currentStage: z.string().optional(),
    description: z.string().optional(),
    source: z.string().optional(),
    runId: z.string().optional(),
    status: z.string().optional(),
    statusMessage: z.string().optional(),
    tags: z.array(z.lazy(() => marshalModelVersionTagSchema)).optional(),
    runLink: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    user_id: d.userId,
    current_stage: d.currentStage,
    description: d.description,
    source: d.source,
    run_id: d.runId,
    status: d.status,
    status_message: d.statusMessage,
    tags: d.tags,
    run_link: d.runLink,
  }));

export const marshalModelVersionDatabricksSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    currentStage: z.string().optional(),
    description: z.string().optional(),
    source: z.string().optional(),
    runId: z.string().optional(),
    status: z.string().optional(),
    statusMessage: z.string().optional(),
    openRequests: z.array(z.lazy(() => marshalActivitySchema)).optional(),
    permissionLevel: z.string().optional(),
    tags: z.array(z.lazy(() => marshalModelVersionTagSchema)).optional(),
    runLink: z.string().optional(),
    emailSubscriptionStatus: z.string().optional(),
    featureList: z.lazy(() => marshalFeatureListSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    user_id: d.userId,
    current_stage: d.currentStage,
    description: d.description,
    source: d.source,
    run_id: d.runId,
    status: d.status,
    status_message: d.statusMessage,
    open_requests: d.openRequests,
    permission_level: d.permissionLevel,
    tags: d.tags,
    run_link: d.runLink,
    email_subscription_status: d.emailSubscriptionStatus,
    feature_list: d.featureList,
  }));

export const marshalModelVersionTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalRegisteredModelSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    description: z.string().optional(),
    latestVersions: z.array(z.lazy(() => marshalModelVersionSchema)).optional(),
    tags: z.array(z.lazy(() => marshalRegisteredModelTagSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    user_id: d.userId,
    description: d.description,
    latest_versions: d.latestVersions,
    tags: d.tags,
  }));

export const marshalRegisteredModelDatabricksSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    description: z.string().optional(),
    latestVersions: z.array(z.lazy(() => marshalModelVersionSchema)).optional(),
    id: z.string().optional(),
    permissionLevel: z.string().optional(),
    tags: z.array(z.lazy(() => marshalRegisteredModelTagSchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    user_id: d.userId,
    description: d.description,
    latest_versions: d.latestVersions,
    id: d.id,
    permission_level: d.permissionLevel,
    tags: d.tags,
  }));

export const marshalRegisteredModelTagSchema: z.ZodType = z
  .object({
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    key: d.key,
    value: d.value,
  }));

export const marshalRegistryWebhookSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    events: z.array(z.string()).optional(),
    creationTimestamp: z.bigint().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    description: z.string().optional(),
    status: z.string().optional(),
    httpUrlSpec: z.lazy(() => marshalHttpUrlSpecSchema).optional(),
    jobSpec: z.lazy(() => marshalJobSpecSchema).optional(),
    modelName: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    events: d.events,
    creation_timestamp: d.creationTimestamp,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    description: d.description,
    status: d.status,
    http_url_spec: d.httpUrlSpec,
    job_spec: d.jobSpec,
    model_name: d.modelName,
  }));

export const marshalRejectTransitionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    stage: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    stage: d.stage,
    comment: d.comment,
  }));

export const marshalRejectTransitionResponseSchema: z.ZodType = z
  .object({
    activity: z.lazy(() => marshalActivitySchema).optional(),
  })
  .transform(d => ({
    activity: d.activity,
  }));

export const marshalRenameRegisteredModelRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    newName: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    new_name: d.newName,
  }));

export const marshalRenameRegisteredModelResponseSchema: z.ZodType = z
  .object({
    registeredModel: z.lazy(() => marshalRegisteredModelSchema).optional(),
  })
  .transform(d => ({
    registered_model: d.registeredModel,
  }));

export const marshalSearchModelVersionsRequestSchema: z.ZodType = z
  .object({
    filter: z.string().optional(),
    maxResults: z.bigint().optional(),
    orderBy: z.array(z.string()).optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    filter: d.filter,
    max_results: d.maxResults,
    order_by: d.orderBy,
    page_token: d.pageToken,
  }));

export const marshalSearchModelVersionsResponseSchema: z.ZodType = z
  .object({
    modelVersions: z.array(z.lazy(() => marshalModelVersionSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    model_versions: d.modelVersions,
    next_page_token: d.nextPageToken,
  }));

export const marshalSearchRegisteredModelsRequestSchema: z.ZodType = z
  .object({
    filter: z.string().optional(),
    maxResults: z.bigint().optional(),
    orderBy: z.array(z.string()).optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    filter: d.filter,
    max_results: d.maxResults,
    order_by: d.orderBy,
    page_token: d.pageToken,
  }));

export const marshalSearchRegisteredModelsResponseSchema: z.ZodType = z
  .object({
    registeredModels: z
      .array(z.lazy(() => marshalRegisteredModelSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    registered_models: d.registeredModels,
    next_page_token: d.nextPageToken,
  }));

export const marshalSetModelVersionTagRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    key: d.key,
    value: d.value,
  }));

export const marshalSetModelVersionTagResponseSchema: z.ZodType = z.object({});

export const marshalSetRegisteredModelTagRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    key: z.string().optional(),
    value: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    key: d.key,
    value: d.value,
  }));

export const marshalSetRegisteredModelTagResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalTestRegistryWebhookRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    event: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    event: d.event,
  }));

export const marshalTestRegistryWebhookResponseSchema: z.ZodType = z
  .object({
    statusCode: z.number().int().optional(),
    body: z.string().optional(),
  })
  .transform(d => ({
    status_code: d.statusCode,
    body: d.body,
  }));

export const marshalTransitionModelVersionStageDatabricksRequestSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      version: z.string().optional(),
      stage: z.string().optional(),
      archiveExistingVersions: z.boolean().optional(),
      comment: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
      version: d.version,
      stage: d.stage,
      archive_existing_versions: d.archiveExistingVersions,
      comment: d.comment,
    }));

export const marshalTransitionModelVersionStageDatabricksResponseSchema: z.ZodType =
  z
    .object({
      modelVersionDatabricks: z
        .lazy(() => marshalModelVersionDatabricksSchema)
        .optional(),
    })
    .transform(d => ({
      model_version_databricks: d.modelVersionDatabricks,
    }));

export const marshalTransitionRequestSchema: z.ZodType = z
  .object({
    creationTimestamp: z.bigint().optional(),
    userId: z.string().optional(),
    activityType: z.string().optional(),
    comment: z.string().optional(),
    lastUpdatedTimestamp: z.bigint().optional(),
    fromStage: z.string().optional(),
    toStage: z.string().optional(),
    systemComment: z.string().optional(),
    availableActions: z.array(z.string()).optional(),
    id: z.string().optional(),
  })
  .transform(d => ({
    creation_timestamp: d.creationTimestamp,
    user_id: d.userId,
    activity_type: d.activityType,
    comment: d.comment,
    last_updated_timestamp: d.lastUpdatedTimestamp,
    from_stage: d.fromStage,
    to_stage: d.toStage,
    system_comment: d.systemComment,
    available_actions: d.availableActions,
    id: d.id,
  }));

export const marshalUpdateCommentRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    comment: d.comment,
  }));

export const marshalUpdateCommentResponseSchema: z.ZodType = z
  .object({
    comment: z.lazy(() => marshalCommentObjectSchema).optional(),
  })
  .transform(d => ({
    comment: d.comment,
  }));

export const marshalUpdateModelVersionRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    version: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    version: d.version,
    description: d.description,
  }));

export const marshalUpdateModelVersionResponseSchema: z.ZodType = z
  .object({
    modelVersion: z.lazy(() => marshalModelVersionSchema).optional(),
  })
  .transform(d => ({
    model_version: d.modelVersion,
  }));

export const marshalUpdateRegisteredModelRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
  }));

export const marshalUpdateRegisteredModelResponseSchema: z.ZodType = z
  .object({
    registeredModel: z.lazy(() => marshalRegisteredModelSchema).optional(),
  })
  .transform(d => ({
    registered_model: d.registeredModel,
  }));

export const marshalUpdateRegistryWebhookRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    events: z.array(z.string()).optional(),
    description: z.string().optional(),
    status: z.string().optional(),
    httpUrlSpec: z.lazy(() => marshalHttpUrlSpecSchema).optional(),
    jobSpec: z.lazy(() => marshalJobSpecSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    events: d.events,
    description: d.description,
    status: d.status,
    http_url_spec: d.httpUrlSpec,
    job_spec: d.jobSpec,
  }));

export const marshalUpdateRegistryWebhookResponseSchema: z.ZodType = z
  .object({
    webhook: z.lazy(() => marshalRegistryWebhookSchema).optional(),
  })
  .transform(d => ({
    webhook: d.webhook,
  }));

/** Converts Activity messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Activity = {
  /** Returns the JSON of the message. */
  toJson: (message: Activity): string =>
    jsonBigint.stringify(marshalActivitySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Activity =>
    unmarshalActivitySchema.parse(parseJson(json)),
};

/** Converts ApproveTransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApproveTransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ApproveTransitionRequest): string =>
    jsonBigint.stringify(marshalApproveTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApproveTransitionRequest =>
    unmarshalApproveTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts ApproveTransitionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ApproveTransitionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ApproveTransitionResponse): string =>
    jsonBigint.stringify(marshalApproveTransitionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ApproveTransitionResponse =>
    unmarshalApproveTransitionResponseSchema.parse(parseJson(json)),
};

/** Converts CommentObject messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CommentObject = {
  /** Returns the JSON of the message. */
  toJson: (message: CommentObject): string =>
    jsonBigint.stringify(marshalCommentObjectSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CommentObject =>
    unmarshalCommentObjectSchema.parse(parseJson(json)),
};

/** Converts CreateCommentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCommentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCommentRequest): string =>
    jsonBigint.stringify(marshalCreateCommentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCommentRequest =>
    unmarshalCreateCommentRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCommentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCommentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCommentResponse): string =>
    jsonBigint.stringify(marshalCreateCommentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCommentResponse =>
    unmarshalCreateCommentResponseSchema.parse(parseJson(json)),
};

/** Converts CreateModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateModelVersionRequest): string =>
    jsonBigint.stringify(marshalCreateModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateModelVersionRequest =>
    unmarshalCreateModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts CreateModelVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateModelVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateModelVersionResponse): string =>
    jsonBigint.stringify(
      marshalCreateModelVersionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateModelVersionResponse =>
    unmarshalCreateModelVersionResponseSchema.parse(parseJson(json)),
};

/** Converts CreateRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalCreateRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRegisteredModelRequest =>
    unmarshalCreateRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRegisteredModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRegisteredModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRegisteredModelResponse): string =>
    jsonBigint.stringify(
      marshalCreateRegisteredModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRegisteredModelResponse =>
    unmarshalCreateRegisteredModelResponseSchema.parse(parseJson(json)),
};

/** Converts CreateRegistryWebhookRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRegistryWebhookRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRegistryWebhookRequest): string =>
    jsonBigint.stringify(
      marshalCreateRegistryWebhookRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRegistryWebhookRequest =>
    unmarshalCreateRegistryWebhookRequestSchema.parse(parseJson(json)),
};

/** Converts CreateRegistryWebhookResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateRegistryWebhookResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateRegistryWebhookResponse): string =>
    jsonBigint.stringify(
      marshalCreateRegistryWebhookResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateRegistryWebhookResponse =>
    unmarshalCreateRegistryWebhookResponseSchema.parse(parseJson(json)),
};

/** Converts CreateTransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateTransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateTransitionRequest): string =>
    jsonBigint.stringify(marshalCreateTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateTransitionRequest =>
    unmarshalCreateTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts CreateTransitionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateTransitionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateTransitionResponse): string =>
    jsonBigint.stringify(marshalCreateTransitionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateTransitionResponse =>
    unmarshalCreateTransitionResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteCommentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCommentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCommentRequest): string =>
    jsonBigint.stringify(marshalDeleteCommentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCommentRequest =>
    unmarshalDeleteCommentRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCommentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCommentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCommentResponse): string =>
    jsonBigint.stringify(marshalDeleteCommentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCommentResponse =>
    unmarshalDeleteCommentResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionRequest): string =>
    jsonBigint.stringify(marshalDeleteModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionRequest =>
    unmarshalDeleteModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionResponse): string =>
    jsonBigint.stringify(
      marshalDeleteModelVersionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionResponse =>
    unmarshalDeleteModelVersionResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionTagRequest): string =>
    jsonBigint.stringify(
      marshalDeleteModelVersionTagRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionTagRequest =>
    unmarshalDeleteModelVersionTagRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteModelVersionTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteModelVersionTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteModelVersionTagResponse): string =>
    jsonBigint.stringify(
      marshalDeleteModelVersionTagResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteModelVersionTagResponse =>
    unmarshalDeleteModelVersionTagResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelRequest =>
    unmarshalDeleteRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelResponse): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelResponse =>
    unmarshalDeleteRegisteredModelResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelTagRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelTagRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelTagRequest =>
    unmarshalDeleteRegisteredModelTagRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRegisteredModelTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegisteredModelTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegisteredModelTagResponse): string =>
    jsonBigint.stringify(
      marshalDeleteRegisteredModelTagResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegisteredModelTagResponse =>
    unmarshalDeleteRegisteredModelTagResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteRegistryWebhookRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegistryWebhookRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegistryWebhookRequest): string =>
    jsonBigint.stringify(
      marshalDeleteRegistryWebhookRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegistryWebhookRequest =>
    unmarshalDeleteRegistryWebhookRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteRegistryWebhookResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteRegistryWebhookResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteRegistryWebhookResponse): string =>
    jsonBigint.stringify(
      marshalDeleteRegistryWebhookResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteRegistryWebhookResponse =>
    unmarshalDeleteRegistryWebhookResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteTransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTransitionRequest): string =>
    jsonBigint.stringify(marshalDeleteTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTransitionRequest =>
    unmarshalDeleteTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteTransitionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteTransitionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteTransitionResponse): string =>
    jsonBigint.stringify(marshalDeleteTransitionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteTransitionResponse =>
    unmarshalDeleteTransitionResponseSchema.parse(parseJson(json)),
};

/** Converts FeatureList messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FeatureList = {
  /** Returns the JSON of the message. */
  toJson: (message: FeatureList): string =>
    jsonBigint.stringify(marshalFeatureListSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FeatureList =>
    unmarshalFeatureListSchema.parse(parseJson(json)),
};

/** Converts GetLatestVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetLatestVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetLatestVersionsResponse): string =>
    jsonBigint.stringify(marshalGetLatestVersionsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetLatestVersionsResponse =>
    unmarshalGetLatestVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts GetModelVersionDownloadUriRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionDownloadUriRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionDownloadUriRequest): string =>
    jsonBigint.stringify(
      marshalGetModelVersionDownloadUriRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionDownloadUriRequest =>
    unmarshalGetModelVersionDownloadUriRequestSchema.parse(parseJson(json)),
};

/** Converts GetModelVersionDownloadUriResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionDownloadUriResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionDownloadUriResponse): string =>
    jsonBigint.stringify(
      marshalGetModelVersionDownloadUriResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionDownloadUriResponse =>
    unmarshalGetModelVersionDownloadUriResponseSchema.parse(parseJson(json)),
};

/** Converts GetModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionRequest): string =>
    jsonBigint.stringify(marshalGetModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionRequest =>
    unmarshalGetModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts GetModelVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetModelVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetModelVersionResponse): string =>
    jsonBigint.stringify(marshalGetModelVersionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetModelVersionResponse =>
    unmarshalGetModelVersionResponseSchema.parse(parseJson(json)),
};

/** Converts GetRegisteredModelDatabricksRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRegisteredModelDatabricksRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRegisteredModelDatabricksRequest): string =>
    jsonBigint.stringify(
      marshalGetRegisteredModelDatabricksRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRegisteredModelDatabricksRequest =>
    unmarshalGetRegisteredModelDatabricksRequestSchema.parse(parseJson(json)),
};

/** Converts GetRegisteredModelDatabricksResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetRegisteredModelDatabricksResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetRegisteredModelDatabricksResponse): string =>
    jsonBigint.stringify(
      marshalGetRegisteredModelDatabricksResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetRegisteredModelDatabricksResponse =>
    unmarshalGetRegisteredModelDatabricksResponseSchema.parse(parseJson(json)),
};

/** Converts HttpUrlSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const HttpUrlSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: HttpUrlSpec): string =>
    jsonBigint.stringify(marshalHttpUrlSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): HttpUrlSpec =>
    unmarshalHttpUrlSpecSchema.parse(parseJson(json)),
};

/** Converts JobSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JobSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: JobSpec): string =>
    jsonBigint.stringify(marshalJobSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JobSpec =>
    unmarshalJobSpecSchema.parse(parseJson(json)),
};

/** Converts LinkedFeature messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LinkedFeature = {
  /** Returns the JSON of the message. */
  toJson: (message: LinkedFeature): string =>
    jsonBigint.stringify(marshalLinkedFeatureSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LinkedFeature =>
    unmarshalLinkedFeatureSchema.parse(parseJson(json)),
};

/** Converts ListLatestVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListLatestVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListLatestVersionsRequest): string =>
    jsonBigint.stringify(marshalListLatestVersionsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListLatestVersionsRequest =>
    unmarshalListLatestVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRegisteredModelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegisteredModelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegisteredModelsRequest): string =>
    jsonBigint.stringify(
      marshalListRegisteredModelsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegisteredModelsRequest =>
    unmarshalListRegisteredModelsRequestSchema.parse(parseJson(json)),
};

/** Converts ListRegisteredModelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegisteredModelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegisteredModelsResponse): string =>
    jsonBigint.stringify(
      marshalListRegisteredModelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegisteredModelsResponse =>
    unmarshalListRegisteredModelsResponseSchema.parse(parseJson(json)),
};

/** Converts ListRegistryWebhooksRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegistryWebhooksRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegistryWebhooksRequest): string =>
    jsonBigint.stringify(
      marshalListRegistryWebhooksRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegistryWebhooksRequest =>
    unmarshalListRegistryWebhooksRequestSchema.parse(parseJson(json)),
};

/** Converts ListRegistryWebhooksResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListRegistryWebhooksResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListRegistryWebhooksResponse): string =>
    jsonBigint.stringify(
      marshalListRegistryWebhooksResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListRegistryWebhooksResponse =>
    unmarshalListRegistryWebhooksResponseSchema.parse(parseJson(json)),
};

/** Converts ListTransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTransitionRequest): string =>
    jsonBigint.stringify(marshalListTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTransitionRequest =>
    unmarshalListTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts ListTransitionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListTransitionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListTransitionResponse): string =>
    jsonBigint.stringify(marshalListTransitionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListTransitionResponse =>
    unmarshalListTransitionResponseSchema.parse(parseJson(json)),
};

/** Converts ModelVersion messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelVersion = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelVersion): string =>
    jsonBigint.stringify(marshalModelVersionSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelVersion =>
    unmarshalModelVersionSchema.parse(parseJson(json)),
};

/** Converts ModelVersionDatabricks messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelVersionDatabricks = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelVersionDatabricks): string =>
    jsonBigint.stringify(marshalModelVersionDatabricksSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelVersionDatabricks =>
    unmarshalModelVersionDatabricksSchema.parse(parseJson(json)),
};

/** Converts ModelVersionTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ModelVersionTag = {
  /** Returns the JSON of the message. */
  toJson: (message: ModelVersionTag): string =>
    jsonBigint.stringify(marshalModelVersionTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ModelVersionTag =>
    unmarshalModelVersionTagSchema.parse(parseJson(json)),
};

/** Converts RegisteredModel messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModel = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModel): string =>
    jsonBigint.stringify(marshalRegisteredModelSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModel =>
    unmarshalRegisteredModelSchema.parse(parseJson(json)),
};

/** Converts RegisteredModelDatabricks messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModelDatabricks = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModelDatabricks): string =>
    jsonBigint.stringify(marshalRegisteredModelDatabricksSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModelDatabricks =>
    unmarshalRegisteredModelDatabricksSchema.parse(parseJson(json)),
};

/** Converts RegisteredModelTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegisteredModelTag = {
  /** Returns the JSON of the message. */
  toJson: (message: RegisteredModelTag): string =>
    jsonBigint.stringify(marshalRegisteredModelTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegisteredModelTag =>
    unmarshalRegisteredModelTagSchema.parse(parseJson(json)),
};

/** Converts RegistryWebhook messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegistryWebhook = {
  /** Returns the JSON of the message. */
  toJson: (message: RegistryWebhook): string =>
    jsonBigint.stringify(marshalRegistryWebhookSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegistryWebhook =>
    unmarshalRegistryWebhookSchema.parse(parseJson(json)),
};

/** Converts RejectTransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RejectTransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RejectTransitionRequest): string =>
    jsonBigint.stringify(marshalRejectTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RejectTransitionRequest =>
    unmarshalRejectTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts RejectTransitionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RejectTransitionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RejectTransitionResponse): string =>
    jsonBigint.stringify(marshalRejectTransitionResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RejectTransitionResponse =>
    unmarshalRejectTransitionResponseSchema.parse(parseJson(json)),
};

/** Converts RenameRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RenameRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RenameRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalRenameRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RenameRegisteredModelRequest =>
    unmarshalRenameRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts RenameRegisteredModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RenameRegisteredModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RenameRegisteredModelResponse): string =>
    jsonBigint.stringify(
      marshalRenameRegisteredModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RenameRegisteredModelResponse =>
    unmarshalRenameRegisteredModelResponseSchema.parse(parseJson(json)),
};

/** Converts SearchModelVersionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchModelVersionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchModelVersionsRequest): string =>
    jsonBigint.stringify(
      marshalSearchModelVersionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchModelVersionsRequest =>
    unmarshalSearchModelVersionsRequestSchema.parse(parseJson(json)),
};

/** Converts SearchModelVersionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchModelVersionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchModelVersionsResponse): string =>
    jsonBigint.stringify(
      marshalSearchModelVersionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchModelVersionsResponse =>
    unmarshalSearchModelVersionsResponseSchema.parse(parseJson(json)),
};

/** Converts SearchRegisteredModelsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchRegisteredModelsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchRegisteredModelsRequest): string =>
    jsonBigint.stringify(
      marshalSearchRegisteredModelsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchRegisteredModelsRequest =>
    unmarshalSearchRegisteredModelsRequestSchema.parse(parseJson(json)),
};

/** Converts SearchRegisteredModelsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchRegisteredModelsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchRegisteredModelsResponse): string =>
    jsonBigint.stringify(
      marshalSearchRegisteredModelsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchRegisteredModelsResponse =>
    unmarshalSearchRegisteredModelsResponseSchema.parse(parseJson(json)),
};

/** Converts SetModelVersionTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetModelVersionTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetModelVersionTagRequest): string =>
    jsonBigint.stringify(marshalSetModelVersionTagRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetModelVersionTagRequest =>
    unmarshalSetModelVersionTagRequestSchema.parse(parseJson(json)),
};

/** Converts SetModelVersionTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetModelVersionTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SetModelVersionTagResponse): string =>
    jsonBigint.stringify(
      marshalSetModelVersionTagResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetModelVersionTagResponse =>
    unmarshalSetModelVersionTagResponseSchema.parse(parseJson(json)),
};

/** Converts SetRegisteredModelTagRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetRegisteredModelTagRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SetRegisteredModelTagRequest): string =>
    jsonBigint.stringify(
      marshalSetRegisteredModelTagRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetRegisteredModelTagRequest =>
    unmarshalSetRegisteredModelTagRequestSchema.parse(parseJson(json)),
};

/** Converts SetRegisteredModelTagResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SetRegisteredModelTagResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SetRegisteredModelTagResponse): string =>
    jsonBigint.stringify(
      marshalSetRegisteredModelTagResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SetRegisteredModelTagResponse =>
    unmarshalSetRegisteredModelTagResponseSchema.parse(parseJson(json)),
};

/** Converts TestRegistryWebhookRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TestRegistryWebhookRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TestRegistryWebhookRequest): string =>
    jsonBigint.stringify(
      marshalTestRegistryWebhookRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TestRegistryWebhookRequest =>
    unmarshalTestRegistryWebhookRequestSchema.parse(parseJson(json)),
};

/** Converts TestRegistryWebhookResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TestRegistryWebhookResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: TestRegistryWebhookResponse): string =>
    jsonBigint.stringify(
      marshalTestRegistryWebhookResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TestRegistryWebhookResponse =>
    unmarshalTestRegistryWebhookResponseSchema.parse(parseJson(json)),
};

/** Converts TransitionModelVersionStageDatabricksRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TransitionModelVersionStageDatabricksRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TransitionModelVersionStageDatabricksRequest): string =>
    jsonBigint.stringify(
      marshalTransitionModelVersionStageDatabricksRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TransitionModelVersionStageDatabricksRequest =>
    unmarshalTransitionModelVersionStageDatabricksRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts TransitionModelVersionStageDatabricksResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TransitionModelVersionStageDatabricksResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: TransitionModelVersionStageDatabricksResponse): string =>
    jsonBigint.stringify(
      marshalTransitionModelVersionStageDatabricksResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TransitionModelVersionStageDatabricksResponse =>
    unmarshalTransitionModelVersionStageDatabricksResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts TransitionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TransitionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: TransitionRequest): string =>
    jsonBigint.stringify(marshalTransitionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TransitionRequest =>
    unmarshalTransitionRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCommentRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCommentRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCommentRequest): string =>
    jsonBigint.stringify(marshalUpdateCommentRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCommentRequest =>
    unmarshalUpdateCommentRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCommentResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCommentResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCommentResponse): string =>
    jsonBigint.stringify(marshalUpdateCommentResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCommentResponse =>
    unmarshalUpdateCommentResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateModelVersionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateModelVersionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateModelVersionRequest): string =>
    jsonBigint.stringify(marshalUpdateModelVersionRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateModelVersionRequest =>
    unmarshalUpdateModelVersionRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateModelVersionResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateModelVersionResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateModelVersionResponse): string =>
    jsonBigint.stringify(
      marshalUpdateModelVersionResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateModelVersionResponse =>
    unmarshalUpdateModelVersionResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateRegisteredModelRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRegisteredModelRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRegisteredModelRequest): string =>
    jsonBigint.stringify(
      marshalUpdateRegisteredModelRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRegisteredModelRequest =>
    unmarshalUpdateRegisteredModelRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRegisteredModelResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRegisteredModelResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRegisteredModelResponse): string =>
    jsonBigint.stringify(
      marshalUpdateRegisteredModelResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRegisteredModelResponse =>
    unmarshalUpdateRegisteredModelResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateRegistryWebhookRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRegistryWebhookRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRegistryWebhookRequest): string =>
    jsonBigint.stringify(
      marshalUpdateRegistryWebhookRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRegistryWebhookRequest =>
    unmarshalUpdateRegistryWebhookRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateRegistryWebhookResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateRegistryWebhookResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateRegistryWebhookResponse): string =>
    jsonBigint.stringify(
      marshalUpdateRegistryWebhookResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateRegistryWebhookResponse =>
    unmarshalUpdateRegistryWebhookResponseSchema.parse(parseJson(json)),
};
