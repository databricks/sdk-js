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
 * Copied from elastic-spark-common/api/messages/runs.proto.
 * Using the original definition to remove coupling with jobs API definition
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomTaskRunLifeCycleState = {
  RUN_LIFE_CYCLE_STATE_UNSPECIFIED: 'RUN_LIFE_CYCLE_STATE_UNSPECIFIED',
  PENDING: 'PENDING',
  RUNNING: 'RUNNING',
  TERMINATING: 'TERMINATING',
  TERMINATED: 'TERMINATED',
  SKIPPED: 'SKIPPED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  BLOCKED: 'BLOCKED',
  WAITING_FOR_RETRY: 'WAITING_FOR_RETRY',
  QUEUED: 'QUEUED',
} as const;
export type CleanRoomTaskRunLifeCycleState =
  | (typeof CleanRoomTaskRunLifeCycleState)[keyof typeof CleanRoomTaskRunLifeCycleState]
  | (string & {});

/**
 * Copied from elastic-spark-common/api/messages/runs.proto.
 * Using the original definition to avoid cyclic dependency.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomTaskRunResultState = {
  RUN_RESULT_STATE_UNSPECIFIED: 'RUN_RESULT_STATE_UNSPECIFIED',
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  TIMEDOUT: 'TIMEDOUT',
  CANCELED: 'CANCELED',
  MAXIMUM_CONCURRENT_RUNS_REACHED: 'MAXIMUM_CONCURRENT_RUNS_REACHED',
  UPSTREAM_CANCELED: 'UPSTREAM_CANCELED',
  UPSTREAM_FAILED: 'UPSTREAM_FAILED',
  EXCLUDED: 'EXCLUDED',
  EVICTED: 'EVICTED',
  SUCCESS_WITH_FAILURES: 'SUCCESS_WITH_FAILURES',
  UPSTREAM_EVICTED: 'UPSTREAM_EVICTED',
  /** 12 is reserved for previously used SUCCESS_WITH_SKIPPED_CELLS */
  DISABLED: 'DISABLED',
} as const;
export type CleanRoomTaskRunResultState =
  | (typeof CleanRoomTaskRunResultState)[keyof typeof CleanRoomTaskRunResultState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomTaskType = {
  CLEAN_ROOM_TASK_TYPE_UNSPECIFIED: 'CLEAN_ROOM_TASK_TYPE_UNSPECIFIED',
  NOTEBOOK: 'NOTEBOOK',
  JAR: 'JAR',
} as const;
export type CleanRoomTaskType =
  | (typeof CleanRoomTaskType)[keyof typeof CleanRoomTaskType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ColumnTypeName = {
  BOOLEAN: 'BOOLEAN',
  BYTE: 'BYTE',
  SHORT: 'SHORT',
  INT: 'INT',
  LONG: 'LONG',
  FLOAT: 'FLOAT',
  DOUBLE: 'DOUBLE',
  DATE: 'DATE',
  TIMESTAMP: 'TIMESTAMP',
  STRING: 'STRING',
  BINARY: 'BINARY',
  DECIMAL: 'DECIMAL',
  INTERVAL: 'INTERVAL',
  ARRAY: 'ARRAY',
  STRUCT: 'STRUCT',
  MAP: 'MAP',
  CHAR: 'CHAR',
  NULL: 'NULL',
  USER_DEFINED_TYPE: 'USER_DEFINED_TYPE',
  TIMESTAMP_NTZ: 'TIMESTAMP_NTZ',
  VARIANT: 'VARIANT',
  GEOMETRY: 'GEOMETRY',
  GEOGRAPHY: 'GEOGRAPHY',
  TABLE_TYPE: 'TABLE_TYPE',
} as const;
export type ColumnTypeName =
  | (typeof ColumnTypeName)[keyof typeof ColumnTypeName]
  | (string & {});

/** Compliance standard for SHIELD customers. See README.md for how instructions of how to add new standards. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ComplianceStandard = {
  /** Sentinel value, should not be used in prod */
  COMPLIANCE_STANDARD_UNSPECIFIED: 'COMPLIANCE_STANDARD_UNSPECIFIED',
  /**
   * For customers who buy Enhanced Security Compliance (ESC) product
   * but don't belong to any standards.
   */
  NONE: 'NONE',
  /** Industry standards below */
  HIPAA: 'HIPAA',
  PCI_DSS: 'PCI_DSS',
  FEDRAMP_MODERATE: 'FEDRAMP_MODERATE',
  IRAP_PROTECTED: 'IRAP_PROTECTED',
  /** Only available in AWS GovCloud */
  FEDRAMP_HIGH: 'FEDRAMP_HIGH',
  FEDRAMP_IL5: 'FEDRAMP_IL5',
  /** International Traffic in Arms Regulations (ITAR); Export Administration Regulations (EAR) */
  ITAR_EAR: 'ITAR_EAR',
  /** UK Cyber Essential Plus */
  CYBER_ESSENTIAL_PLUS: 'CYBER_ESSENTIAL_PLUS',
  /**
   * The Government of Canada (GC) Protected B
   * https://www.tpsgc-pwgsc.gc.ca/esc-src/protection-safeguarding/niveaux-levels-eng.html
   */
  CANADA_PROTECTED_B: 'CANADA_PROTECTED_B',
  /**
   * Japan Information system Security Management and Assessment Program
   * https://www.ismap.go.jp/csm?id=kb_article_view&sysparm_article=KB0010301&sys_kb_id=9b6741cec305821032713201150131c2&spa=1
   */
  ISMAP: 'ISMAP',
  /**
   * HITRUST
   * https://hitrustalliance.net/
   */
  HITRUST: 'HITRUST',
  /** Korea Financial Security Institute */
  K_FSI: 'K_FSI',
  /** Cloud Computing Compliance Criteria Catalogue for Germany */
  GERMANY_C5: 'GERMANY_C5',
  /** Trusted Information Security Assessment Exchange, a compliance standard for automotive industry for Germany */
  GERMANY_TISAX: 'GERMANY_TISAX',
  /**
   * KSA ECC/CCC/DCC standards.
   * Saudi Arabia cybersecurity compliance frameworks mandated by the National Cybersecurity Authority (NCA).
   */
  KSA_ECC_CCC_DCC: 'KSA_ECC_CCC_DCC',
} as const;
export type ComplianceStandard =
  | (typeof ComplianceStandard)[keyof typeof ComplianceStandard]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoom_AccessRestricted = {
  NO_RESTRICTION: 'NO_RESTRICTION',
  CSP_MISMATCH: 'CSP_MISMATCH',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoom_AccessRestricted =
  | (typeof CleanRoom_AccessRestricted)[keyof typeof CleanRoom_AccessRestricted]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoom_Status_Enum = {
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  ACTIVE: 'ACTIVE',
  PROVISIONING: 'PROVISIONING',
  DELETED: 'DELETED',
  FAILED: 'FAILED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoom_Status_Enum =
  | (typeof CleanRoom_Status_Enum)[keyof typeof CleanRoom_Status_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomAsset_AssetType = {
  ASSET_TYPE_UNSPECIFIED: 'ASSET_TYPE_UNSPECIFIED',
  TABLE: 'TABLE',
  NOTEBOOK_FILE: 'NOTEBOOK_FILE',
  VOLUME: 'VOLUME',
  VIEW: 'VIEW',
  FOREIGN_TABLE: 'FOREIGN_TABLE',
  JAR_ANALYSIS: 'JAR_ANALYSIS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomAsset_AssetType =
  | (typeof CleanRoomAsset_AssetType)[keyof typeof CleanRoomAsset_AssetType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomAsset_Status_Enum = {
  ENUM_UNSPECIFIED: 'ENUM_UNSPECIFIED',
  ACTIVE: 'ACTIVE',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  PENDING: 'PENDING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomAsset_Status_Enum =
  | (typeof CleanRoomAsset_Status_Enum)[keyof typeof CleanRoomAsset_Status_Enum]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomAutoApprovalRule_AuthorScope = {
  AUTHOR_SCOPE_UNSPECIFIED: 'AUTHOR_SCOPE_UNSPECIFIED',
  ANY_AUTHOR: 'ANY_AUTHOR',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomAutoApprovalRule_AuthorScope =
  | (typeof CleanRoomAutoApprovalRule_AuthorScope)[keyof typeof CleanRoomAutoApprovalRule_AuthorScope]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomJarAnalysisReview_JarAnalysisReviewState = {
  JAR_ANALYSIS_REVIEW_STATE_UNSPECIFIED:
    'JAR_ANALYSIS_REVIEW_STATE_UNSPECIFIED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PENDING: 'PENDING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomJarAnalysisReview_JarAnalysisReviewState =
  | (typeof CleanRoomJarAnalysisReview_JarAnalysisReviewState)[keyof typeof CleanRoomJarAnalysisReview_JarAnalysisReviewState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomJarAnalysisReview_JarAnalysisReviewSubReason = {
  JAR_ANALYSIS_REVIEW_SUB_REASON_UNSPECIFIED:
    'JAR_ANALYSIS_REVIEW_SUB_REASON_UNSPECIFIED',
  AUTO_APPROVED: 'AUTO_APPROVED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomJarAnalysisReview_JarAnalysisReviewSubReason =
  | (typeof CleanRoomJarAnalysisReview_JarAnalysisReviewSubReason)[keyof typeof CleanRoomJarAnalysisReview_JarAnalysisReviewSubReason]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomNotebookReview_NotebookReviewState = {
  NOTEBOOK_REVIEW_STATE_UNSPECIFIED: 'NOTEBOOK_REVIEW_STATE_UNSPECIFIED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  PENDING: 'PENDING',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomNotebookReview_NotebookReviewState =
  | (typeof CleanRoomNotebookReview_NotebookReviewState)[keyof typeof CleanRoomNotebookReview_NotebookReviewState]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomNotebookReview_NotebookReviewSubReason = {
  NOTEBOOK_REVIEW_SUB_REASON_UNSPECIFIED:
    'NOTEBOOK_REVIEW_SUB_REASON_UNSPECIFIED',
  BACKFILLED: 'BACKFILLED',
  AUTO_APPROVED: 'AUTO_APPROVED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomNotebookReview_NotebookReviewSubReason =
  | (typeof CleanRoomNotebookReview_NotebookReviewSubReason)[keyof typeof CleanRoomNotebookReview_NotebookReviewSubReason]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const CleanRoomOutputCatalog_OutputCatalogStatus = {
  OUTPUT_CATALOG_STATUS_UNSPECIFIED: 'OUTPUT_CATALOG_STATUS_UNSPECIFIED',
  /** The clean room is not eligible for output catalog. */
  NOT_ELIGIBLE: 'NOT_ELIGIBLE',
  /** The output catalog of the clean room is not yet created. */
  NOT_CREATED: 'NOT_CREATED',
  /** The output catalog of the clean room is created. */
  CREATED: 'CREATED',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type CleanRoomOutputCatalog_OutputCatalogStatus =
  | (typeof CleanRoomOutputCatalog_OutputCatalogStatus)[keyof typeof CleanRoomOutputCatalog_OutputCatalogStatus]
  | (string & {});

/**
 * The filtering protocol used by the DP. For private and public preview, SEG will only
 * support TCP filtering (i.e. DNS based filtering, filtering by destination IP address),
 * so protocol will be set to TCP by default and hidden from the user. In the future, users
 * may be able to select HTTP filtering (i.e. SNI based filtering, filtering by FQDN).
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationFilteringProtocol =
  {
    INTERNET_DESTINATION_FILTERING_PROTOCOL_UNSPECIFIED:
      'INTERNET_DESTINATION_FILTERING_PROTOCOL_UNSPECIFIED',
    TCP: 'TCP',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationFilteringProtocol =

    | (typeof EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationFilteringProtocol)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationFilteringProtocol]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationType =
  {
    INTERNET_DESTINATION_TYPE_UNSPECIFIED:
      'INTERNET_DESTINATION_TYPE_UNSPECIFIED',
    FQDN: 'FQDN',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationType =

    | (typeof EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationType)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationType]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_LogOnlyModeType =
  {
    LOG_ONLY_MODE_TYPE_UNSPECIFIED: 'LOG_ONLY_MODE_TYPE_UNSPECIFIED',
    ALL_SERVICES: 'ALL_SERVICES',
    SELECTED_SERVICES: 'SELECTED_SERVICES',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_LogOnlyModeType =

    | (typeof EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_LogOnlyModeType)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_LogOnlyModeType]
    | (string & {});

/** The values should match the list of workloads used in networkconfig.proto */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_WorkloadType =
  {
    WORKLOAD_TYPE_UNSPECIFIED: 'WORKLOAD_TYPE_UNSPECIFIED',
    DBSQL: 'DBSQL',
    ML_SERVING: 'ML_SERVING',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_WorkloadType =
  | (typeof EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_WorkloadType)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_WorkloadType]
  | (string & {});

/**
 * At which level can <Databricks> and <Databricks> managed compute access Internet.
 * FULL_ACCESS: <Databricks> can access Internet. No blocking rules will apply.
 * RESTRICTED_ACCESS: <Databricks> can only access explicitly allowed internet and storage destinations,
 * as well as UC connections and external locations.
 * PRIVATE_ACCESS_ONLY (not used): <Databricks> can only access destinations via private link.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_RestrictionMode = {
  RESTRICTION_MODE_UNSPECIFIED: 'RESTRICTION_MODE_UNSPECIFIED',
  FULL_ACCESS: 'FULL_ACCESS',
  PRIVATE_ACCESS_ONLY: 'PRIVATE_ACCESS_ONLY',
  RESTRICTED_ACCESS: 'RESTRICTED_ACCESS',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_RestrictionMode =
  | (typeof EgressNetworkPolicy_InternetAccessPolicy_RestrictionMode)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_RestrictionMode]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EgressNetworkPolicy_InternetAccessPolicy_StorageDestination_StorageDestinationType =
  {
    STORAGE_DESTINATION_TYPE_UNSPECIFIED:
      'STORAGE_DESTINATION_TYPE_UNSPECIFIED',
    AWS_S3: 'AWS_S3',
    CLOUDFLARE_R2: 'CLOUDFLARE_R2',
    AZURE_STORAGE: 'AZURE_STORAGE',
    GOOGLE_CLOUD_STORAGE: 'GOOGLE_CLOUD_STORAGE',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type EgressNetworkPolicy_InternetAccessPolicy_StorageDestination_StorageDestinationType =

    | (typeof EgressNetworkPolicy_InternetAccessPolicy_StorageDestination_StorageDestinationType)[keyof typeof EgressNetworkPolicy_InternetAccessPolicy_StorageDestination_StorageDestinationType]
    | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PartitionSpecification_Partition_PartitionValue_PartitionValueOp =
  {
    EQUAL: 'EQUAL',
    LIKE: 'LIKE',
  } as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type PartitionSpecification_Partition_PartitionValue_PartitionValueOp =
  | (typeof PartitionSpecification_Partition_PartitionValue_PartitionValueOp)[keyof typeof PartitionSpecification_Partition_PartitionValue_PartitionValueOp]
  | (string & {});

/**
 * A clean room is a secure, Databricks-managed environment where collaborators from one or more
 * Unity Catalog metastores share tables, views, volumes and notebooks and run approved analyses
 * without seeing each other's data. Each collaborator sees the clean room as a securable in their
 * own metastore, while the analyses run in a central clean room in the cloud and region chosen at
 * creation.
 */
export interface CleanRoom {
  /**
   * The name of the clean room.
   * It should follow [UC securable naming requirements](https://docs.databricks.com/en/data-governance/unity-catalog/index.html#securable-object-naming-requirements).
   */
  name?: string | undefined;
  /**
   * Central clean room details. During creation, users need to specify
   * cloud_vendor, region, and collaborators.global_metastore_id.
   * This field will not be filled in the ListCleanRooms call.
   */
  remoteDetailedInfo?: CleanRoomRemoteDetail | undefined;
  /**
   * This is the <Databricks> username of the owner of the local clean room securable for permission management.
   * When creating a clean room, leave it empty or set it to the caller.
   */
  owner?: string | undefined;
  /**
   * Free-form description of the clean room. Comments are local to the caller's metastore and are
   * not shared with the other collaborators.
   */
  comment?: string | undefined;
  /** When the clean room was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** When the clean room was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Clean room status. */
  status?: CleanRoom_Status_Enum | undefined;
  /** The alias of the collaborator tied to the local clean room. */
  localCollaboratorAlias?: string | undefined;
  /**
   * Output catalog of the clean room. It is an output only field. Output catalog is manipulated
   * using the separate CreateCleanRoomOutputCatalog API.
   */
  outputCatalog?: CleanRoomOutputCatalog | undefined;
  /** Whether clean room access is restricted due to [CSP](https://docs.databricks.com/en/security/privacy/security-profile.html) */
  accessRestricted?: CleanRoom_AccessRestricted | undefined;
  /**
   * Whether allow task to write to shared output schema.
   * When enabled, clean room task runs triggered by the current collaborator
   * can write to the run-scoped shared output schema which is accessible by all collaborators.
   */
  enableSharedOutput?: boolean | undefined;
}

/** Clean room status. */
// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface CleanRoom_Status {}

/** Metadata of the clean room asset */
export interface CleanRoomAsset {
  /**
   * The name of the clean room this asset belongs to.
   * This field is required for create operations and populated by the server for responses.
   */
  cleanRoomName?: string | undefined;
  /**
   * A fully qualified name that uniquely identifies the asset within the clean room.
   * This is also the name displayed in the clean room UI.
   *
   * For UC securable assets (tables, volumes, etc.), the format is *shared_catalog*.*shared_schema*.*asset_name*
   *
   * For notebooks, the name is the notebook file name.
   * For jar analyses, the name is the jar analysis name.
   * For Genie spaces, the name is derived from the clean room; the caller does not choose it.
   */
  name?: string | undefined;
  /** The type of the asset. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  /** When the asset is added to the clean room, in epoch milliseconds. */
  addedAt?: bigint | undefined;
  /**
   * The sharing status of the asset. `PERMISSION_DENIED` means the clean room owner no longer has
   * the privileges needed on the underlying Unity Catalog object, so the asset is not shared into the
   * clean room.
   */
  status?: CleanRoomAsset_Status_Enum | undefined;
  /** The alias of the collaborator who owns this asset */
  ownerCollaboratorAlias?: string | undefined;
  /** asset-type specific local information of the asset */
  localDetails?:
    | {
        $case: 'tableLocalDetails';
        /**
         * Local details for a table that are only available to its owner.
         * Present if and only if **asset_type** is **TABLE** or **STREAMING_TABLE**
         */
        tableLocalDetails: CleanRoomAsset_TableLocalDetails;
      }
    | {
        $case: 'volumeLocalDetails';
        /**
         * Local details for a volume that are only available to its owner.
         * Present if and only if **asset_type** is **VOLUME**
         */
        volumeLocalDetails: CleanRoomAsset_VolumeLocalDetails;
      }
    | {
        $case: 'viewLocalDetails';
        /**
         * Local details for a view that are only available to its owner.
         * Present if and only if **asset_type** is **VIEW** or **METRIC_VIEW**
         */
        viewLocalDetails: CleanRoomAsset_ViewLocalDetails;
      }
    | {
        $case: 'foreignTableLocalDetails';
        /**
         * Local details for a foreign table that are only available to its owner.
         * Present if and only if **asset_type** is **FOREIGN_TABLE**
         */
        foreignTableLocalDetails: CleanRoomAsset_ForeignTableLocalDetails;
      }
    | undefined;
  /** the asset-type specific information. Will not be returned by list */
  details?:
    | {
        $case: 'table';
        /**
         * Table details available to all collaborators of the clean room.
         * Present if and only if **asset_type** is **TABLE** or **STREAMING_TABLE**
         */
        table: CleanRoomAsset_Table;
      }
    | {
        $case: 'notebook';
        /**
         * Notebook details available to all collaborators of the clean room.
         * Present if and only if **asset_type** is **NOTEBOOK_FILE**
         */
        notebook: CleanRoomAsset_Notebook;
      }
    | {
        $case: 'view';
        /**
         * View details available to all collaborators of the clean room.
         * Present if and only if **asset_type** is **VIEW** or **METRIC_VIEW**
         */
        view: CleanRoomAsset_View;
      }
    | {
        $case: 'foreignTable';
        /**
         * Foreign table details available to all collaborators of the clean room.
         * Present if and only if **asset_type** is **FOREIGN_TABLE**
         */
        foreignTable: CleanRoomAsset_ForeignTable;
      }
    | {
        $case: 'jarAnalysis';
        /**
         * Jar analysis details available to all collaborators of the clean room.
         * Present if and only if **asset_type** is **JAR_ANALYSIS**
         */
        jarAnalysis: CleanRoomAsset_JarAnalysis;
      }
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_ForeignTable {
  /** The metadata information of the columns in the foreign table */
  columns?: ColumnInfo[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_ForeignTableLocalDetails {
  /**
   * The fully qualified name of the foreign table in its owner's local metastore,
   * in the format of *catalog*.*schema*.*foreign_table_name*
   */
  localName?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_JarAnalysis {
  /** Server generated etag that represents the jar analysis version. */
  etag?: string | undefined;
  /** Optional description of the jar analysis shown to all collaborators. */
  description?: string | undefined;
  /** Collaborators that can run the jar. */
  runnerCollaboratorAliases?: string[] | undefined;
  /** All existing approvals or rejections. */
  reviews?: CleanRoomJarAnalysisReview[] | undefined;
  /** Top-level status derived from all reviews. */
  reviewState?: CleanRoomJarAnalysisReview_JarAnalysisReviewState | undefined;
  /**
   * The full name of the class containing the main method to be executed. This class must be contained in a JAR provided as a library
   * The code must use `SparkContext.getOrCreate` to obtain a Spark context; otherwise, runs of the job fail
   */
  mainClassName?: string | undefined;
  /**
   * The full paths in central to the jar files that are added to the library during execution (e.g. /Volumes/creator/schema/volume/folder/my_jar_file.jar)
   * Only returned for the owner collaborator.
   */
  centralJarFilePaths?: string[] | undefined;
  /**
   * The serverless environment version used to execute the JAR analysis (e.g. "4").
   * If not specified, uses the service-configured JAR analysis default.
   */
  environmentVersion?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_Notebook {
  /**
   * Base 64 representation of the notebook contents.
   * This is the same format as returned by [workspace/export](https://docs.databricks.com/api/workspace/workspace/export) with the format of **HTML**.
   */
  notebookContent?: string | undefined;
  /** Server generated etag that represents the notebook version. */
  etag?: string | undefined;
  /** Aliases of collaborators that can run the notebook. */
  runnerCollaboratorAliases?: string[] | undefined;
  /** All existing approvals or rejections */
  reviews?: CleanRoomNotebookReview[] | undefined;
  /** Top-level status derived from all reviews */
  reviewState?: CleanRoomNotebookReview_NotebookReviewState | undefined;
  /** Optional description of the notebook shown to all collaborators. */
  description?: string | undefined;
  /**
   * The serverless environment version used to execute the notebook (e.g. "4").
   * Defaults to "2" if not specified.
   */
  environmentVersion?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-empty-object-type -- Proto-style nested message name.
export interface CleanRoomAsset_Status {}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_Table {
  /** The metadata information of the columns in the table */
  columns?: ColumnInfo[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_TableLocalDetails {
  /**
   * The fully qualified name of the table in its owner's local metastore,
   * in the format of *catalog*.*schema*.*table_name*
   */
  localName?: string | undefined;
  /** Partition filtering specification for a shared table. */
  partitions?: PartitionSpecification_Partition[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_View {
  /** The metadata information of the columns in the view */
  columns?: ColumnInfo[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_ViewLocalDetails {
  /**
   * The fully qualified name of the view in its owner's local metastore,
   * in the format of *catalog*.*schema*.*view_name*
   */
  localName?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomAsset_VolumeLocalDetails {
  /**
   * The fully qualified name of the volume in its owner's local metastore,
   * in the format of *catalog*.*schema*.*volume_name*
   */
  localName?: string | undefined;
}

/**
 * An auto-approval rule approves matching notebooks on behalf of its owner without a manual review.
 * A notebook matches when its author and designated runner match the rule.
 */
export interface CleanRoomAutoApprovalRule {
  /** The name of the clean room this auto-approval rule belongs to. */
  cleanRoomName?: string | undefined;
  /** A generated UUID identifying the rule. */
  ruleId?: string | undefined;
  /** The alias identifies the caller's collaborator, on whose behalf the rule creates approvals. */
  ruleOwnerCollaboratorAlias?: string | undefined;
  /** The auto-approved notebook authors. For 2P, this can only be the other collaborator. */
  authors?:
    | {
        $case: 'authorCollaboratorAlias';
        /**
         * The alias identifies the notebook author covered by the rule. The author must be a different
         * collaborator from the rule owner. Set either author_collaborator_alias or author_scope.
         */
        authorCollaboratorAlias: string;
      }
    | {
        $case: 'authorScope';
        /**
         * The scope determines which authors the rule covers. ANY_AUTHOR covers all other collaborators and
         * requires a clean room with at least three collaborators.
         */
        authorScope: CleanRoomAutoApprovalRule_AuthorScope;
      }
    | undefined;
  /** The auto-approved notebook runners. Initially, this can only be one specific runner. */
  runners?:
    | {
        $case: 'runnerCollaboratorAlias';
        /** The alias identifies the single collaborator designated to run matching notebooks. */
        runnerCollaboratorAlias: string;
      }
    | undefined;
  /** Timestamp of when the rule was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
}

/** Publicly visible clean room collaborator. */
export interface CleanRoomCollaborator {
  /** The global Unity Catalog metastore ID of the collaborator. The identifier is of format cloud:region:metastore-uuid. */
  globalMetastoreId?: string | undefined;
  /**
   * [Organization name](:method:metastores/list#metastores-delta_sharing_organization_name)
   * configured in the metastore
   */
  organizationName?: string | undefined;
  /**
   * Workspace ID of the user who is receiving the clean room "invitation". Must be specified if
   * invite_recipient_email is specified.
   * It should be empty when the collaborator is the creator of the clean room.
   */
  inviteRecipientWorkspaceId?: bigint | undefined;
  /**
   * Email of the user who is receiving the clean room "invitation". It should be empty
   * for the creator of the clean room, and non-empty for the invitees of the clean room.
   * It is only returned in the output when clean room creator calls GET
   */
  inviteRecipientEmail?: string | undefined;
  /**
   * Collaborator alias specified by the clean room creator. It is unique across all collaborators of this clean room, and used to derive
   * multiple values internally such as catalog alias and clean room name for single metastore clean rooms.
   * It should follow [UC securable naming requirements](https://docs.databricks.com/en/data-governance/unity-catalog/index.html#securable-object-naming-requirements).
   */
  collaboratorAlias?: string | undefined;
  /**
   * Generated display name for the collaborator. In the case of a single metastore clean room, it is the clean
   * room name. For x-metastore clean rooms, it is the organization name of the metastore. It is not restricted to
   * these values and could change in the future
   */
  displayName?: string | undefined;
}

/** This only applies to a JAR Analysis as a first-class asset in the Clean Room, and not to Volumes */
export interface CleanRoomJarAnalysisReview {
  /** collaborator alias of the reviewer */
  reviewerCollaboratorAlias?: string | undefined;
  /** timestamp of when the review was submitted */
  createdAtMillis?: bigint | undefined;
  /** review outcome */
  reviewState?: CleanRoomJarAnalysisReview_JarAnalysisReviewState | undefined;
  /** review comment */
  comment?: string | undefined;
  /** specified when the review was not explicitly made by a user */
  reviewSubReason?:
    | CleanRoomJarAnalysisReview_JarAnalysisReviewSubReason
    | undefined;
}

export interface CleanRoomNotebookReview {
  /** Collaborator alias of the reviewer */
  reviewerCollaboratorAlias?: string | undefined;
  /** When the review was submitted, in epoch milliseconds */
  createdAtMillis?: bigint | undefined;
  /** Review outcome */
  reviewState?: CleanRoomNotebookReview_NotebookReviewState | undefined;
  /** Review comment */
  comment?: string | undefined;
  /** Specified when the review was not explicitly made by a user */
  reviewSubReason?: CleanRoomNotebookReview_NotebookReviewSubReason | undefined;
}

/** Stores information about a single task run. */
export interface CleanRoomNotebookTaskRun {
  /** Asset name of the notebook executed in this task run. */
  notebookName?: string | undefined;
  /** When the task run started, in epoch milliseconds. */
  startTime?: bigint | undefined;
  /** Duration of the task run, in milliseconds. */
  runDuration?: bigint | undefined;
  /** State of the task run. */
  notebookJobRunState?: CleanRoomTaskRunState | undefined;
  /**
   * Job run info of the task in the runner's local workspace.
   * This field is only included in the LIST API.
   * if the task was run within the same workspace the API is being called.
   * If the task run was in a different workspace under the same metastore, only the workspace_id is included.
   */
  collaboratorJobRunInfo?: CollaboratorJobRunInfo | undefined;
  /** Name of the output schema associated with the clean rooms notebook task run. */
  outputSchemaName?: string | undefined;
  /** Expiration time of the output schema of the task run (if any), in epoch milliseconds. */
  outputSchemaExpirationTime?: bigint | undefined;
  /** Etag of the notebook executed in this task run, used to identify the notebook version. */
  notebookEtag?: string | undefined;
  /** The timestamp of when the notebook was last updated. */
  notebookUpdatedAt?: bigint | undefined;
  /**
   * Name of the shared output schema associated with the clean rooms notebook task run.
   * This schema is accessible by all collaborators when enable_shared_output is true.
   */
  sharedOutputSchemaName?: string | undefined;
  /** Expiration time of the shared output schema of the task run (if any), in epoch milliseconds. */
  sharedOutputSchemaExpirationTime?: bigint | undefined;
}

export interface CleanRoomOutputCatalog {
  /** Status of the output catalog for the calling collaborator. */
  status?: CleanRoomOutputCatalog_OutputCatalogStatus | undefined;
  /**
   * The name of the output catalog in UC.
   * It should follow [UC securable naming requirements](https://docs.databricks.com/en/data-governance/unity-catalog/index.html#securable-object-naming-requirements).
   * The field will always exist if status is CREATED.
   */
  catalogName?: string | undefined;
}

/** Publicly visible central clean room details. */
export interface CleanRoomRemoteDetail {
  /** Central clean room ID. */
  centralCleanRoomId?: string | undefined;
  /** Cloud vendor (aws,azure,gcp) of the central clean room. */
  cloudVendor?: string | undefined;
  /** Region of the central clean room. */
  region?: string | undefined;
  /**
   * Collaborators in the central clean room. There should be one and only one collaborator
   * in the list that satisfies the owner condition:
   *
   * 1. It has the creator's global_metastore_id (determined by caller of CreateCleanRoom).
   *
   * 2. Its invite_recipient_email is empty.
   */
  collaborators?: CleanRoomCollaborator[] | undefined;
  /** Collaborator who creates the clean room. */
  creator?: CleanRoomCollaborator | undefined;
  /**
   * Egress network policy to apply to the central clean room workspace. Only
   * internet_access.restriction_mode (FULL_ACCESS or RESTRICTED_ACCESS) and
   * internet_access.allowed_internet_destinations can be set. When omitted, internet access is
   * restricted with no allowed destinations.
   */
  egressNetworkPolicy?: EgressNetworkPolicy | undefined;
  /**
   * Compliance security profile of the central clean room. It is taken from the creator's workspace
   * when the clean room is created; a collaborator whose workspace profile differs sees
   * access_restricted set to CSP_MISMATCH.
   */
  complianceSecurityProfile?: ComplianceSecurityProfile | undefined;
  /**
   * Whether to enable shared output for the central clean room.
   * When enabled, clean room task runs can write to the run-scoped shared output schema
   * which is accessible by all collaborators.
   */
  enableSharedOutput?: boolean | undefined;
  /**
   * Alias of the provider collaborator. If set, packaged clean rooms mode is enabled.
   * The consumer's experience is restricted: they can view notebook names and READMEs,
   * add their own data assets, and trigger runs, but cannot view notebook code,
   * provider data assets, or notebook run output.
   */
  packageProviderCollaboratorAlias?: string | undefined;
}

/** Stores information about a single task run. */
export interface CleanRoomTaskRun {
  /** Name of the executable. */
  name?: string | undefined;
  /** The type of Clean Room task. */
  taskType?: CleanRoomTaskType | undefined;
  /** When the task run started, in epoch milliseconds. */
  startTime?: bigint | undefined;
  /** Duration of the task run, in milliseconds. */
  runDuration?: bigint | undefined;
  /** State of the task run. */
  taskRunState?: CleanRoomTaskRunState | undefined;
  /**
   * Job run info of the task in the runner's local workspace.
   * This field is only included in the LIST API if the task was run within the same workspace the API is being called.
   * If the task run was in a different workspace under the same metastore, only the workspace_id is included.
   */
  collaboratorJobRunInfo?: CollaboratorJobRunInfo | undefined;
  /** Information about run output */
  outputInfo?: CleanRoomTaskRun_OutputInfo | undefined;
  /** Information about the analysis run (etag, updated at) */
  analysisDetails?: CleanRoomTaskRun_CleanRoomTaskAnalysisDetails | undefined;
  /**
   * Information about shared output accessible by all collaborators.
   * This field is only populated when enable_shared_output is true.
   */
  sharedOutputInfo?: CleanRoomTaskRun_OutputInfo | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomTaskRun_CleanRoomTaskAnalysisDetails {
  /** Etag of the asset executed in this task run, used to identify the asset version. */
  etag?: string | undefined;
  /** The timestamp of when the asset was last updated. */
  updatedAt?: bigint | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface CleanRoomTaskRun_OutputInfo {
  /** Name of the output schema associated with the clean room task run. */
  outputSchemaName?: string | undefined;
  /** Expiration time of the output schema of the task run (if any), in epoch milliseconds. */
  outputSchemaExpirationTime?: bigint | undefined;
}

/** Stores the run state of the clean rooms notebook task. */
export interface CleanRoomTaskRunState {
  /** A value indicating the run's current lifecycle state. This field is always available in the response. Note: Additional states might be introduced in future releases. */
  lifeCycleState?: CleanRoomTaskRunLifeCycleState | undefined;
  /** A value indicating the run's result. This field is only available for terminal lifecycle states. Note: Additional states might be introduced in future releases. */
  resultState?: CleanRoomTaskRunResultState | undefined;
}

export interface CollaboratorJobRunInfo {
  /** Job ID of the task run in the collaborator's workspace. */
  collaboratorJobId?: bigint | undefined;
  /** Job run ID of the task run in the collaborator's workspace. */
  collaboratorJobRunId?: bigint | undefined;
  /** Task run ID of the task run in the collaborator's workspace. */
  collaboratorTaskRunId?: bigint | undefined;
  /** ID of the collaborator's workspace that triggered the task run. */
  collaboratorWorkspaceId?: bigint | undefined;
  /** Alias of the collaborator that triggered the task run. */
  collaboratorAlias?: string | undefined;
}

export interface ColumnInfo {
  /** Name of Column. */
  name?: string | undefined;
  /** Full data type specification as SQL/catalogString text. */
  typeText?: string | undefined;
  /**
   * The name of the column's data type, for example STRING, DECIMAL or STRUCT. The complete type, including
   * parameters such as the precision of a decimal or the element type of an array, is in type_text.
   */
  typeName?: ColumnTypeName | undefined;
  /** Ordinal position of column (starting at position 0). */
  position?: number | undefined;
  /** Digits of precision; required for DecimalTypes. */
  typePrecision?: number | undefined;
  /** Digits to right of decimal; Required for DecimalTypes. */
  typeScale?: number | undefined;
  /** Format of IntervalType. */
  typeIntervalType?: string | undefined;
  /** Full data type specification, JSON-serialized. */
  typeJson?: string | undefined;
  /** User-provided free-form text description. */
  comment?: string | undefined;
  /** Whether field may be Null (default: true). */
  nullable?: boolean | undefined;
  /** Partition index for column. */
  partitionIndex?: number | undefined;
  /**
   * The column mask function applied to this column, if any. A column mask is a SQL user-defined function
   * that transforms the values a query returns for the column. See
   * https://docs.databricks.com/aws/en/tables/row-and-column-filters for details.
   */
  mask?: ColumnMask | undefined;
}

export interface ColumnMask {
  /** The full name of the column mask SQL UDF. */
  functionName?: string | undefined;
  /**
   * The list of additional table columns to be passed as input to the column mask function. The
   * first arg of the mask function should be of the type of the column being masked and the
   * types of the rest of the args should match the types of columns in 'using_column_names'.
   */
  usingColumnNames?: string[] | undefined;
  /**
   * The list of table columns or literals to be passed as additional arguments to a column mask
   * function, carrying the type (column reference vs constant literal) of each argument.
   * Deprecated: use using_column_names instead.
   */
  usingArguments?: PolicyFunctionArgument[] | undefined;
}

/** The compliance security profile used to process regulated data following compliance standards. */
export interface ComplianceSecurityProfile {
  /** Whether the compliance security profile is enabled. */
  isEnabled?: boolean | undefined;
  /** The list of compliance standards that the compliance security profile is configured to enforce. */
  complianceStandards?: ComplianceStandard[] | undefined;
}

export interface CreateCleanRoomAssetRequest {
  asset?: CleanRoomAsset | undefined;
}

export interface CreateCleanRoomAssetReviewRequest {
  /** The name identifies the clean room containing the asset. */
  cleanRoomName?: string | undefined;
  /** The name identifies the asset within the clean room. For notebooks, this is the notebook file name. */
  name?: string | undefined;
  /** Reviews support NOTEBOOK_FILE and JAR_ANALYSIS assets. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  review?:
    | {
        $case: 'notebookReview';
        /**
         * The review applies to a NOTEBOOK_FILE asset.
         * Exactly one of notebook_review and jar_analysis_review must be set.
         */
        notebookReview: NotebookVersionReview;
      }
    | {
        $case: 'jarAnalysisReview';
        /** The review applies to a JAR_ANALYSIS asset. */
        jarAnalysisReview: JarAnalysisVersionReview;
      }
    | undefined;
}

export interface CreateCleanRoomAssetReviewResponse {
  /** The list contains each collaborator's latest review for the notebook version. */
  notebookReviews?: CleanRoomNotebookReview[] | undefined;
  /** The list contains each collaborator's latest review for the JAR analysis version. */
  jarAnalysisReviews?: CleanRoomJarAnalysisReview[] | undefined;
  reviewState?:
    | {
        $case: 'notebookReviewState';
        /**
         * The state combines all notebook reviews. Any rejection makes the state REJECTED; otherwise,
         * the state is APPROVED if all collaborators have approved, or PENDING if approvals are missing.
         */
        notebookReviewState: CleanRoomNotebookReview_NotebookReviewState;
      }
    | {
        $case: 'jarAnalysisReviewState';
        /**
         * The state combines all JAR analysis reviews. Any rejection makes the state REJECTED; otherwise,
         * the state is APPROVED if all collaborators have approved, or PENDING if approvals are missing.
         */
        jarAnalysisReviewState: CleanRoomJarAnalysisReview_JarAnalysisReviewState;
      }
    | undefined;
}

export interface CreateCleanRoomAutoApprovalRuleRequest {
  /** The rule specifies the author selector and designated runner alias for automatic approvals. */
  autoApprovalRule?: CleanRoomAutoApprovalRule | undefined;
}

export interface CreateCleanRoomOutputCatalogRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  outputCatalog?: CleanRoomOutputCatalog | undefined;
}

export interface CreateCleanRoomOutputCatalogResponse {
  /** The output catalog that was created. */
  outputCatalog?: CleanRoomOutputCatalog | undefined;
}

export interface CreateCleanRoomRequest {
  cleanRoom?: CleanRoom | undefined;
}

export interface DeleteCleanRoomAssetRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /** The type of the asset. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  /** The fully qualified name of the asset, it is same as the name field in CleanRoomAsset. */
  name?: string | undefined;
}

/**
 * Response for delete clean room request. Using an empty message since the generic Empty proto does not externd
 * UnshadedMessageMarker.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteCleanRoomAssetResponse {}

export interface DeleteCleanRoomAutoApprovalRuleRequest {
  /** The name identifies the clean room containing the rule. */
  cleanRoomName?: string | undefined;
  /** The UUID identifies the auto-approval rule owned by the caller's collaborator. */
  ruleId?: string | undefined;
}

export interface DeleteCleanRoomRequest {
  /** Name of the clean room. */
  name?: string | undefined;
}

/**
 * The network policies applying for egress traffic.
 * This message is used by the UI/REST API. We translate this message to the format expected by the
 * dataplane in Lakehouse Network Manager (for the format expected by the dataplane,
 * see networkconfig.textproto).
 */
export interface EgressNetworkPolicy {
  /** The access policy enforced for egress traffic to the internet. */
  internetAccess?: EgressNetworkPolicy_InternetAccessPolicy | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_InternetAccessPolicy {
  restrictionMode?:
    | EgressNetworkPolicy_InternetAccessPolicy_RestrictionMode
    | undefined;
  allowedInternetDestinations?:
    | EgressNetworkPolicy_InternetAccessPolicy_InternetDestination[]
    | undefined;
  allowedStorageDestinations?:
    | EgressNetworkPolicy_InternetAccessPolicy_StorageDestination[]
    | undefined;
  /** Optional. If not specified, assume the policy is enforced for all workloads. */
  logOnlyMode?:
    | EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode
    | undefined;
}

/**
 * Users can specify accessible internet destinations when outbound access is restricted.
 * We only support domain name (FQDN) destinations for the time being,
 * though going forwards we want to support host names and IP addresses.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_InternetAccessPolicy_InternetDestination {
  destination?: string | undefined;
  type?:
    | EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationType
    | undefined;
  protocol?:
    | EgressNetworkPolicy_InternetAccessPolicy_InternetDestination_InternetDestinationFilteringProtocol
    | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode {
  logOnlyModeType?:
    | EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_LogOnlyModeType
    | undefined;
  workloads?:
    | EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode_WorkloadType[]
    | undefined;
}

/** Users can specify accessible storage destinations. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface EgressNetworkPolicy_InternetAccessPolicy_StorageDestination {
  bucketName?: string | undefined;
  region?: string | undefined;
  type?:
    | EgressNetworkPolicy_InternetAccessPolicy_StorageDestination_StorageDestinationType
    | undefined;
  azureStorageAccount?: string | undefined;
  allowedPaths?: string[] | undefined;
  azureStorageService?: string | undefined;
  azureDnsZone?: string | undefined;
  azureContainer?: string | undefined;
}

export interface GetCleanRoomAssetRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /** The type of the asset. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  /** The fully qualified name of the asset, it is same as the name field in CleanRoomAsset. */
  name?: string | undefined;
}

export interface GetCleanRoomAssetRevisionRequest {
  /** The name identifies the clean room containing the asset. */
  cleanRoomName?: string | undefined;
  /** The name identifies the asset within the clean room. For notebooks, this is the notebook file name. */
  name?: string | undefined;
  /** The type identifies the asset whose revisions are being retrieved. NOTEBOOK_FILE identifies a notebook. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  /**
   * The opaque etag identifies the stored version to retrieve.
   * Use an etag returned by the list asset revisions method.
   */
  etag?: string | undefined;
}

export interface GetCleanRoomAutoApprovalRuleRequest {
  /** The name identifies the clean room containing the rule. */
  cleanRoomName?: string | undefined;
  /** The UUID identifies the auto-approval rule owned by the caller's collaborator. */
  ruleId?: string | undefined;
}

export interface GetCleanRoomRequest {
  /** Name of the clean room. */
  name?: string | undefined;
}

export interface JarAnalysisVersionReview {
  /** The etag identifies the latest JAR analysis version to review. */
  etag?: string | undefined;
  /** The decision is APPROVED to approve the JAR analysis or REJECTED to reject it. */
  reviewState?: CleanRoomJarAnalysisReview_JarAnalysisReviewState | undefined;
  /** The comment explains the review decision. */
  comment?: string | undefined;
}

export interface ListCleanRoomAssetRevisionsRequest {
  /** The name identifies the clean room containing the asset. */
  cleanRoomName?: string | undefined;
  /** The name identifies the asset within the clean room. For notebooks, this is the notebook file name. */
  name?: string | undefined;
  /** The type identifies the asset whose revisions are being retrieved. NOTEBOOK_FILE identifies a notebook. */
  assetType?: CleanRoomAsset_AssetType | undefined;
  /** The value limits the number of asset revisions to return. The default is 10. */
  pageSize?: number | undefined;
  /** The token comes from next_page_token in the previous response. Omit it to retrieve the first page. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomAssetRevisionsResponse {
  revisions?: CleanRoomAsset[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListCleanRoomAssetsRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomAssetsResponse {
  /** Assets in the clean room. */
  assets?: CleanRoomAsset[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * page_token should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListCleanRoomAutoApprovalRulesRequest {
  /** The name identifies the clean room containing the rule. */
  cleanRoomName?: string | undefined;
  /** The value limits the number of rules to return. The default is 100, and the value must be greater than zero. */
  pageSize?: number | undefined;
  /** The token comes from next_page_token in the previous response. Omit it to retrieve the first page. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomAutoApprovalRulesResponse {
  rules?: CleanRoomAutoApprovalRule[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * page_token should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListCleanRoomNotebookTaskRunsRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /** Notebook name */
  notebookName?: string | undefined;
  /** The maximum number of task runs to return. Currently ignored - all runs will be returned. */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomNotebookTaskRunsResponse {
  /** Name of the clean room. */
  runs?: CleanRoomNotebookTaskRun[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * page_token should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListCleanRoomTaskRunsRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /** Executable name. */
  name?: string | undefined;
  /** Filter by the type of Clean Room task. */
  taskType?: CleanRoomTaskType | undefined;
  /** The maximum number of task runs to return. Maximum value of 100. */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomTaskRunsResponse {
  /** Task runs in the clean room. */
  runs?: CleanRoomTaskRun[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * page_token should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface ListCleanRoomsRequest {
  /** Maximum number of clean rooms to return (i.e., the page length). Defaults to 100. */
  pageSize?: number | undefined;
  /** Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListCleanRoomsResponse {
  cleanRooms?: CleanRoom[] | undefined;
  /**
   * Opaque token to retrieve the next page of results. Absent if there are no more pages.
   * page_token should be set to this value for the next request (for the next page of results).
   */
  nextPageToken?: string | undefined;
}

export interface NotebookVersionReview {
  /** The etag identifies the latest notebook version to review. */
  etag?: string | undefined;
  /** The decision is APPROVED to approve the notebook or REJECTED to reject it. */
  reviewState?: CleanRoomNotebookReview_NotebookReviewState | undefined;
  /** The comment explains the review decision. */
  comment?: string | undefined;
}

/**
 * PartitionSpecification defines the format of partition filtering specification for shared tables.
 * It consists of a list of Partitions which in turn include a list of PartitionValues.
 * - Partitions inside a single PartitionSpecification have OR logical relationship.
 * - PartitionValues inside a single Partition have AND logical relationship.
 * - PartitionValue.name must have distinct values inside a single Partition.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface PartitionSpecification {}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PartitionSpecification_Partition {
  /**
   * An array of partition values. A row belongs to the partition when it matches every value in
   * the array, and each `name` must appear at most once in the array.
   */
  values?: PartitionSpecification_Partition_PartitionValue[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface PartitionSpecification_Partition_PartitionValue {
  /** The name of the partition column. */
  name?: string | undefined;
  /**
   * The value of the partition column. For **EQUAL** and **LIKE**, an unset value means `null`.
   * When this field is set, fields `recipient_property_key` and `in_values` can not be set.
   */
  value?: string | undefined;
  /**
   * The key of a Delta Sharing recipient's property. For example "databricks-account-id".
   * When this field is set, fields `value` and `in_values` can not be set.
   */
  recipientPropertyKey?: string | undefined;
  /**
   * The operator to apply for the value. **EQUAL** matches the partition value exactly;
   * **LIKE** matches it against a SQL `LIKE` pattern; **IN** matches any of `in_values`.
   */
  op?:
    | PartitionSpecification_Partition_PartitionValue_PartitionValueOp
    | undefined;
}

/**
 * A positional argument passed to a row filter or column mask function.
 * Distinguishes between column references and literals.
 */
export interface PolicyFunctionArgument {
  arg?:
    | {
        $case: 'column';
        /** A column reference. */
        column: string;
      }
    | {
        $case: 'constant';
        /** A constant literal. */
        constant: string;
      }
    | undefined;
}

export interface UpdateCleanRoomAssetRequest {
  /** Name of the clean room. */
  cleanRoomName?: string | undefined;
  /**
   * The asset to update.
   * The asset's `name` and `asset_type` fields are used to identify the asset to update.
   */
  asset?: CleanRoomAsset | undefined;
}

export interface UpdateCleanRoomAutoApprovalRuleRequest {
  /** The auto-approval rule to update. The rule_id field is used to identify the rule to update. */
  autoApprovalRule?: CleanRoomAutoApprovalRule | undefined;
}

export interface UpdateCleanRoomRequest {
  /** Name of the clean room. */
  name?: string | undefined;
  /**
   * Clean room fields to update. Only mutable fields such as owner, comment and
   * enable_shared_output can be changed; remote_detailed_info, status, created_at and updated_at
   * must be omitted.
   */
  cleanRoom?: CleanRoom | undefined;
}

export const unmarshalCleanRoomSchema: z.ZodType<CleanRoom> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    remote_detailed_info: z
      .lazy(() => unmarshalCleanRoomRemoteDetailSchema)
      .nullish()
      .transform(v => v ?? undefined),
    owner: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    local_collaborator_alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    output_catalog: z
      .lazy(() => unmarshalCleanRoomOutputCatalogSchema)
      .nullish()
      .transform(v => v ?? undefined),
    access_restricted: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    enable_shared_output: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    remoteDetailedInfo: d.remote_detailed_info,
    owner: d.owner,
    comment: d.comment,
    createdAt: d.created_at,
    updatedAt: d.updated_at,
    status: d.status,
    localCollaboratorAlias: d.local_collaborator_alias,
    outputCatalog: d.output_catalog,
    accessRestricted: d.access_restricted,
    enableSharedOutput: d.enable_shared_output,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoom_StatusSchema: z.ZodType<CleanRoom_Status> =
  z.object({});

export const unmarshalCleanRoomAssetSchema: z.ZodType<CleanRoomAsset> = z
  .object({
    clean_room_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    asset_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    added_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    owner_collaborator_alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    table_local_details: z
      .lazy(() => unmarshalCleanRoomAsset_TableLocalDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    volume_local_details: z
      .lazy(() => unmarshalCleanRoomAsset_VolumeLocalDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    view_local_details: z
      .lazy(() => unmarshalCleanRoomAsset_ViewLocalDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    foreign_table_local_details: z
      .lazy(() => unmarshalCleanRoomAsset_ForeignTableLocalDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    table: z
      .lazy(() => unmarshalCleanRoomAsset_TableSchema)
      .nullish()
      .transform(v => v ?? undefined),
    notebook: z
      .lazy(() => unmarshalCleanRoomAsset_NotebookSchema)
      .nullish()
      .transform(v => v ?? undefined),
    view: z
      .lazy(() => unmarshalCleanRoomAsset_ViewSchema)
      .nullish()
      .transform(v => v ?? undefined),
    foreign_table: z
      .lazy(() => unmarshalCleanRoomAsset_ForeignTableSchema)
      .nullish()
      .transform(v => v ?? undefined),
    jar_analysis: z
      .lazy(() => unmarshalCleanRoomAsset_JarAnalysisSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [
        d.table_local_details,
        d.volume_local_details,
        d.view_local_details,
        d.foreign_table_local_details,
      ].filter(v => v !== undefined).length <= 1,
    {message: 'CleanRoomAsset.LocalDetails: multiple oneof members set'}
  )
  .refine(
    d =>
      [d.table, d.notebook, d.view, d.foreign_table, d.jar_analysis].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'CleanRoomAsset.Details: multiple oneof members set'}
  )
  .transform(d => ({
    cleanRoomName: d.clean_room_name,
    name: d.name,
    assetType: d.asset_type,
    addedAt: d.added_at,
    status: d.status,
    ownerCollaboratorAlias: d.owner_collaborator_alias,
    localDetails:
      d.table_local_details !== undefined
        ? {
            $case: 'tableLocalDetails' as const,
            tableLocalDetails: d.table_local_details,
          }
        : d.volume_local_details !== undefined
          ? {
              $case: 'volumeLocalDetails' as const,
              volumeLocalDetails: d.volume_local_details,
            }
          : d.view_local_details !== undefined
            ? {
                $case: 'viewLocalDetails' as const,
                viewLocalDetails: d.view_local_details,
              }
            : d.foreign_table_local_details !== undefined
              ? {
                  $case: 'foreignTableLocalDetails' as const,
                  foreignTableLocalDetails: d.foreign_table_local_details,
                }
              : undefined,
    details:
      d.table !== undefined
        ? {$case: 'table' as const, table: d.table}
        : d.notebook !== undefined
          ? {$case: 'notebook' as const, notebook: d.notebook}
          : d.view !== undefined
            ? {$case: 'view' as const, view: d.view}
            : d.foreign_table !== undefined
              ? {$case: 'foreignTable' as const, foreignTable: d.foreign_table}
              : d.jar_analysis !== undefined
                ? {$case: 'jarAnalysis' as const, jarAnalysis: d.jar_analysis}
                : undefined,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_ForeignTableSchema: z.ZodType<CleanRoomAsset_ForeignTable> =
  z
    .object({
      columns: z
        .array(z.lazy(() => unmarshalColumnInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columns: d.columns,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_ForeignTableLocalDetailsSchema: z.ZodType<CleanRoomAsset_ForeignTableLocalDetails> =
  z
    .object({
      local_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      localName: d.local_name,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_JarAnalysisSchema: z.ZodType<CleanRoomAsset_JarAnalysis> =
  z
    .object({
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      runner_collaborator_aliases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      reviews: z
        .array(z.lazy(() => unmarshalCleanRoomJarAnalysisReviewSchema))
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      main_class_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      central_jar_file_paths: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      environment_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      etag: d.etag,
      description: d.description,
      runnerCollaboratorAliases: d.runner_collaborator_aliases,
      reviews: d.reviews,
      reviewState: d.review_state,
      mainClassName: d.main_class_name,
      centralJarFilePaths: d.central_jar_file_paths,
      environmentVersion: d.environment_version,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_NotebookSchema: z.ZodType<CleanRoomAsset_Notebook> =
  z
    .object({
      notebook_content: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      runner_collaborator_aliases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      reviews: z
        .array(z.lazy(() => unmarshalCleanRoomNotebookReviewSchema))
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      environment_version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      notebookContent: d.notebook_content,
      etag: d.etag,
      runnerCollaboratorAliases: d.runner_collaborator_aliases,
      reviews: d.reviews,
      reviewState: d.review_state,
      description: d.description,
      environmentVersion: d.environment_version,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_StatusSchema: z.ZodType<CleanRoomAsset_Status> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_TableSchema: z.ZodType<CleanRoomAsset_Table> =
  z
    .object({
      columns: z
        .array(z.lazy(() => unmarshalColumnInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columns: d.columns,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_TableLocalDetailsSchema: z.ZodType<CleanRoomAsset_TableLocalDetails> =
  z
    .object({
      local_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      partitions: z
        .array(z.lazy(() => unmarshalPartitionSpecification_PartitionSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      localName: d.local_name,
      partitions: d.partitions,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_ViewSchema: z.ZodType<CleanRoomAsset_View> =
  z
    .object({
      columns: z
        .array(z.lazy(() => unmarshalColumnInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columns: d.columns,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_ViewLocalDetailsSchema: z.ZodType<CleanRoomAsset_ViewLocalDetails> =
  z
    .object({
      local_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      localName: d.local_name,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomAsset_VolumeLocalDetailsSchema: z.ZodType<CleanRoomAsset_VolumeLocalDetails> =
  z
    .object({
      local_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      localName: d.local_name,
    }));

export const unmarshalCleanRoomAutoApprovalRuleSchema: z.ZodType<CleanRoomAutoApprovalRule> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_owner_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      author_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      author_scope: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      runner_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.author_collaborator_alias, d.author_scope].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'CleanRoomAutoApprovalRule.Authors: multiple oneof members set'}
    )
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      ruleId: d.rule_id,
      ruleOwnerCollaboratorAlias: d.rule_owner_collaborator_alias,
      authors:
        d.author_collaborator_alias !== undefined
          ? {
              $case: 'authorCollaboratorAlias' as const,
              authorCollaboratorAlias: d.author_collaborator_alias,
            }
          : d.author_scope !== undefined
            ? {$case: 'authorScope' as const, authorScope: d.author_scope}
            : undefined,
      runners:
        d.runner_collaborator_alias !== undefined
          ? {
              $case: 'runnerCollaboratorAlias' as const,
              runnerCollaboratorAlias: d.runner_collaborator_alias,
            }
          : undefined,
      createdAt: d.created_at,
    }));

export const unmarshalCleanRoomCollaboratorSchema: z.ZodType<CleanRoomCollaborator> =
  z
    .object({
      global_metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      organization_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      invite_recipient_workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      invite_recipient_email: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      display_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      globalMetastoreId: d.global_metastore_id,
      organizationName: d.organization_name,
      inviteRecipientWorkspaceId: d.invite_recipient_workspace_id,
      inviteRecipientEmail: d.invite_recipient_email,
      collaboratorAlias: d.collaborator_alias,
      displayName: d.display_name,
    }));

export const unmarshalCleanRoomJarAnalysisReviewSchema: z.ZodType<CleanRoomJarAnalysisReview> =
  z
    .object({
      reviewer_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at_millis: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      review_sub_reason: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      reviewerCollaboratorAlias: d.reviewer_collaborator_alias,
      createdAtMillis: d.created_at_millis,
      reviewState: d.review_state,
      comment: d.comment,
      reviewSubReason: d.review_sub_reason,
    }));

export const unmarshalCleanRoomNotebookReviewSchema: z.ZodType<CleanRoomNotebookReview> =
  z
    .object({
      reviewer_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      created_at_millis: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      review_sub_reason: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      reviewerCollaboratorAlias: d.reviewer_collaborator_alias,
      createdAtMillis: d.created_at_millis,
      reviewState: d.review_state,
      comment: d.comment,
      reviewSubReason: d.review_sub_reason,
    }));

export const unmarshalCleanRoomNotebookTaskRunSchema: z.ZodType<CleanRoomNotebookTaskRun> =
  z
    .object({
      notebook_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      start_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      run_duration: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      notebook_job_run_state: z
        .lazy(() => unmarshalCleanRoomTaskRunStateSchema)
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_job_run_info: z
        .lazy(() => unmarshalCollaboratorJobRunInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      output_schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      output_schema_expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      notebook_etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      shared_output_schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      shared_output_schema_expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      notebookName: d.notebook_name,
      startTime: d.start_time,
      runDuration: d.run_duration,
      notebookJobRunState: d.notebook_job_run_state,
      collaboratorJobRunInfo: d.collaborator_job_run_info,
      outputSchemaName: d.output_schema_name,
      outputSchemaExpirationTime: d.output_schema_expiration_time,
      notebookEtag: d.notebook_etag,
      notebookUpdatedAt: d.notebook_updated_at,
      sharedOutputSchemaName: d.shared_output_schema_name,
      sharedOutputSchemaExpirationTime: d.shared_output_schema_expiration_time,
    }));

export const unmarshalCleanRoomOutputCatalogSchema: z.ZodType<CleanRoomOutputCatalog> =
  z
    .object({
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      status: d.status,
      catalogName: d.catalog_name,
    }));

export const unmarshalCleanRoomRemoteDetailSchema: z.ZodType<CleanRoomRemoteDetail> =
  z
    .object({
      central_clean_room_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      cloud_vendor: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      collaborators: z
        .array(z.lazy(() => unmarshalCleanRoomCollaboratorSchema))
        .nullish()
        .transform(v => v ?? undefined),
      creator: z
        .lazy(() => unmarshalCleanRoomCollaboratorSchema)
        .nullish()
        .transform(v => v ?? undefined),
      egress_network_policy: z
        .lazy(() => unmarshalEgressNetworkPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      compliance_security_profile: z
        .lazy(() => unmarshalComplianceSecurityProfileSchema)
        .nullish()
        .transform(v => v ?? undefined),
      enable_shared_output: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      package_provider_collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      centralCleanRoomId: d.central_clean_room_id,
      cloudVendor: d.cloud_vendor,
      region: d.region,
      collaborators: d.collaborators,
      creator: d.creator,
      egressNetworkPolicy: d.egress_network_policy,
      complianceSecurityProfile: d.compliance_security_profile,
      enableSharedOutput: d.enable_shared_output,
      packageProviderCollaboratorAlias: d.package_provider_collaborator_alias,
    }));

export const unmarshalCleanRoomTaskRunSchema: z.ZodType<CleanRoomTaskRun> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    task_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    start_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    run_duration: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    task_run_state: z
      .lazy(() => unmarshalCleanRoomTaskRunStateSchema)
      .nullish()
      .transform(v => v ?? undefined),
    collaborator_job_run_info: z
      .lazy(() => unmarshalCollaboratorJobRunInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    output_info: z
      .lazy(() => unmarshalCleanRoomTaskRun_OutputInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    analysis_details: z
      .lazy(() => unmarshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    shared_output_info: z
      .lazy(() => unmarshalCleanRoomTaskRun_OutputInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    taskType: d.task_type,
    startTime: d.start_time,
    runDuration: d.run_duration,
    taskRunState: d.task_run_state,
    collaboratorJobRunInfo: d.collaborator_job_run_info,
    outputInfo: d.output_info,
    analysisDetails: d.analysis_details,
    sharedOutputInfo: d.shared_output_info,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema: z.ZodType<CleanRoomTaskRun_CleanRoomTaskAnalysisDetails> =
  z
    .object({
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      etag: d.etag,
      updatedAt: d.updated_at,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalCleanRoomTaskRun_OutputInfoSchema: z.ZodType<CleanRoomTaskRun_OutputInfo> =
  z
    .object({
      output_schema_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      output_schema_expiration_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      outputSchemaName: d.output_schema_name,
      outputSchemaExpirationTime: d.output_schema_expiration_time,
    }));

export const unmarshalCleanRoomTaskRunStateSchema: z.ZodType<CleanRoomTaskRunState> =
  z
    .object({
      life_cycle_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      result_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      lifeCycleState: d.life_cycle_state,
      resultState: d.result_state,
    }));

export const unmarshalCollaboratorJobRunInfoSchema: z.ZodType<CollaboratorJobRunInfo> =
  z
    .object({
      collaborator_job_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_job_run_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_task_run_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_workspace_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      collaborator_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      collaboratorJobId: d.collaborator_job_id,
      collaboratorJobRunId: d.collaborator_job_run_id,
      collaboratorTaskRunId: d.collaborator_task_run_id,
      collaboratorWorkspaceId: d.collaborator_workspace_id,
      collaboratorAlias: d.collaborator_alias,
    }));

export const unmarshalColumnInfoSchema: z.ZodType<ColumnInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type_text: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    position: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_precision: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_scale: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    type_interval_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type_json: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    nullable: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    partition_index: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    mask: z
      .lazy(() => unmarshalColumnMaskSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    typeText: d.type_text,
    typeName: d.type_name,
    position: d.position,
    typePrecision: d.type_precision,
    typeScale: d.type_scale,
    typeIntervalType: d.type_interval_type,
    typeJson: d.type_json,
    comment: d.comment,
    nullable: d.nullable,
    partitionIndex: d.partition_index,
    mask: d.mask,
  }));

export const unmarshalColumnMaskSchema: z.ZodType<ColumnMask> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using_column_names: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    using_arguments: z
      .array(z.lazy(() => unmarshalPolicyFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    usingColumnNames: d.using_column_names,
    usingArguments: d.using_arguments,
  }));

export const unmarshalComplianceSecurityProfileSchema: z.ZodType<ComplianceSecurityProfile> =
  z
    .object({
      is_enabled: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      compliance_standards: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      isEnabled: d.is_enabled,
      complianceStandards: d.compliance_standards,
    }));

export const unmarshalCreateCleanRoomAssetRequestSchema: z.ZodType<CreateCleanRoomAssetRequest> =
  z
    .object({
      asset: z
        .lazy(() => unmarshalCleanRoomAssetSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      asset: d.asset,
    }));

export const unmarshalCreateCleanRoomAssetReviewRequestSchema: z.ZodType<CreateCleanRoomAssetReviewRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_review: z
        .lazy(() => unmarshalNotebookVersionReviewSchema)
        .nullish()
        .transform(v => v ?? undefined),
      jar_analysis_review: z
        .lazy(() => unmarshalJarAnalysisVersionReviewSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.notebook_review, d.jar_analysis_review].filter(v => v !== undefined)
          .length <= 1,
      {
        message:
          'CreateCleanRoomAssetReviewRequest.Review: multiple oneof members set',
      }
    )
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      name: d.name,
      assetType: d.asset_type,
      review:
        d.notebook_review !== undefined
          ? {
              $case: 'notebookReview' as const,
              notebookReview: d.notebook_review,
            }
          : d.jar_analysis_review !== undefined
            ? {
                $case: 'jarAnalysisReview' as const,
                jarAnalysisReview: d.jar_analysis_review,
              }
            : undefined,
    }));

export const unmarshalCreateCleanRoomAssetReviewResponseSchema: z.ZodType<CreateCleanRoomAssetReviewResponse> =
  z
    .object({
      notebook_reviews: z
        .array(z.lazy(() => unmarshalCleanRoomNotebookReviewSchema))
        .nullish()
        .transform(v => v ?? undefined),
      jar_analysis_reviews: z
        .array(z.lazy(() => unmarshalCleanRoomJarAnalysisReviewSchema))
        .nullish()
        .transform(v => v ?? undefined),
      notebook_review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      jar_analysis_review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.notebook_review_state, d.jar_analysis_review_state].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'CreateCleanRoomAssetReviewResponse.ReviewState: multiple oneof members set',
      }
    )
    .transform(d => ({
      notebookReviews: d.notebook_reviews,
      jarAnalysisReviews: d.jar_analysis_reviews,
      reviewState:
        d.notebook_review_state !== undefined
          ? {
              $case: 'notebookReviewState' as const,
              notebookReviewState: d.notebook_review_state,
            }
          : d.jar_analysis_review_state !== undefined
            ? {
                $case: 'jarAnalysisReviewState' as const,
                jarAnalysisReviewState: d.jar_analysis_review_state,
              }
            : undefined,
    }));

export const unmarshalCreateCleanRoomAutoApprovalRuleRequestSchema: z.ZodType<CreateCleanRoomAutoApprovalRuleRequest> =
  z
    .object({
      auto_approval_rule: z
        .lazy(() => unmarshalCleanRoomAutoApprovalRuleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      autoApprovalRule: d.auto_approval_rule,
    }));

export const unmarshalCreateCleanRoomOutputCatalogRequestSchema: z.ZodType<CreateCleanRoomOutputCatalogRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      output_catalog: z
        .lazy(() => unmarshalCleanRoomOutputCatalogSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      outputCatalog: d.output_catalog,
    }));

export const unmarshalCreateCleanRoomOutputCatalogResponseSchema: z.ZodType<CreateCleanRoomOutputCatalogResponse> =
  z
    .object({
      output_catalog: z
        .lazy(() => unmarshalCleanRoomOutputCatalogSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      outputCatalog: d.output_catalog,
    }));

export const unmarshalCreateCleanRoomRequestSchema: z.ZodType<CreateCleanRoomRequest> =
  z
    .object({
      clean_room: z
        .lazy(() => unmarshalCleanRoomSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoom: d.clean_room,
    }));

export const unmarshalDeleteCleanRoomAssetRequestSchema: z.ZodType<DeleteCleanRoomAssetRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      assetType: d.asset_type,
      name: d.name,
    }));

export const unmarshalDeleteCleanRoomAssetResponseSchema: z.ZodType<DeleteCleanRoomAssetResponse> =
  z.object({});

export const unmarshalDeleteCleanRoomAutoApprovalRuleRequestSchema: z.ZodType<DeleteCleanRoomAutoApprovalRuleRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      ruleId: d.rule_id,
    }));

export const unmarshalDeleteCleanRoomRequestSchema: z.ZodType<DeleteCleanRoomRequest> =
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

export const unmarshalEgressNetworkPolicySchema: z.ZodType<EgressNetworkPolicy> =
  z
    .object({
      internet_access: z
        .lazy(() => unmarshalEgressNetworkPolicy_InternetAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      internetAccess: d.internet_access,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_InternetAccessPolicySchema: z.ZodType<EgressNetworkPolicy_InternetAccessPolicy> =
  z
    .object({
      restriction_mode: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_internet_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      allowed_storage_destinations: z
        .array(
          z.lazy(
            () =>
              unmarshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      log_only_mode: z
        .lazy(
          () =>
            unmarshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      restrictionMode: d.restriction_mode,
      allowedInternetDestinations: d.allowed_internet_destinations,
      allowedStorageDestinations: d.allowed_storage_destinations,
      logOnlyMode: d.log_only_mode,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema: z.ZodType<EgressNetworkPolicy_InternetAccessPolicy_InternetDestination> =
  z
    .object({
      destination: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      protocol: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      destination: d.destination,
      type: d.type,
      protocol: d.protocol,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema: z.ZodType<EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode> =
  z
    .object({
      log_only_mode_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      workloads: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      logOnlyModeType: d.log_only_mode_type,
      workloads: d.workloads,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema: z.ZodType<EgressNetworkPolicy_InternetAccessPolicy_StorageDestination> =
  z
    .object({
      bucket_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      region: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_storage_account: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      allowed_paths: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      azure_storage_service: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_dns_zone: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      azure_container: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      bucketName: d.bucket_name,
      region: d.region,
      type: d.type,
      azureStorageAccount: d.azure_storage_account,
      allowedPaths: d.allowed_paths,
      azureStorageService: d.azure_storage_service,
      azureDnsZone: d.azure_dns_zone,
      azureContainer: d.azure_container,
    }));

export const unmarshalGetCleanRoomAssetRequestSchema: z.ZodType<GetCleanRoomAssetRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      assetType: d.asset_type,
      name: d.name,
    }));

export const unmarshalGetCleanRoomAssetRevisionRequestSchema: z.ZodType<GetCleanRoomAssetRevisionRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      name: d.name,
      assetType: d.asset_type,
      etag: d.etag,
    }));

export const unmarshalGetCleanRoomAutoApprovalRuleRequestSchema: z.ZodType<GetCleanRoomAutoApprovalRuleRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      rule_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      ruleId: d.rule_id,
    }));

export const unmarshalGetCleanRoomRequestSchema: z.ZodType<GetCleanRoomRequest> =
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

export const unmarshalJarAnalysisVersionReviewSchema: z.ZodType<JarAnalysisVersionReview> =
  z
    .object({
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      etag: d.etag,
      reviewState: d.review_state,
      comment: d.comment,
    }));

export const unmarshalListCleanRoomAssetRevisionsRequestSchema: z.ZodType<ListCleanRoomAssetRevisionsRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset_type: z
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
      cleanRoomName: d.clean_room_name,
      name: d.name,
      assetType: d.asset_type,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListCleanRoomAssetRevisionsResponseSchema: z.ZodType<ListCleanRoomAssetRevisionsResponse> =
  z
    .object({
      revisions: z
        .array(z.lazy(() => unmarshalCleanRoomAssetSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      revisions: d.revisions,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCleanRoomAssetsRequestSchema: z.ZodType<ListCleanRoomAssetsRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      pageToken: d.page_token,
    }));

export const unmarshalListCleanRoomAssetsResponseSchema: z.ZodType<ListCleanRoomAssetsResponse> =
  z
    .object({
      assets: z
        .array(z.lazy(() => unmarshalCleanRoomAssetSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      assets: d.assets,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCleanRoomAutoApprovalRulesRequestSchema: z.ZodType<ListCleanRoomAutoApprovalRulesRequest> =
  z
    .object({
      clean_room_name: z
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
      cleanRoomName: d.clean_room_name,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListCleanRoomAutoApprovalRulesResponseSchema: z.ZodType<ListCleanRoomAutoApprovalRulesResponse> =
  z
    .object({
      rules: z
        .array(z.lazy(() => unmarshalCleanRoomAutoApprovalRuleSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      rules: d.rules,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCleanRoomNotebookTaskRunsRequestSchema: z.ZodType<ListCleanRoomNotebookTaskRunsRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      notebook_name: z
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
      cleanRoomName: d.clean_room_name,
      notebookName: d.notebook_name,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListCleanRoomNotebookTaskRunsResponseSchema: z.ZodType<ListCleanRoomNotebookTaskRunsResponse> =
  z
    .object({
      runs: z
        .array(z.lazy(() => unmarshalCleanRoomNotebookTaskRunSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runs: d.runs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCleanRoomTaskRunsRequestSchema: z.ZodType<ListCleanRoomTaskRunsRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      task_type: z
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
      cleanRoomName: d.clean_room_name,
      name: d.name,
      taskType: d.task_type,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListCleanRoomTaskRunsResponseSchema: z.ZodType<ListCleanRoomTaskRunsResponse> =
  z
    .object({
      runs: z
        .array(z.lazy(() => unmarshalCleanRoomTaskRunSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      runs: d.runs,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListCleanRoomsRequestSchema: z.ZodType<ListCleanRoomsRequest> =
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

export const unmarshalListCleanRoomsResponseSchema: z.ZodType<ListCleanRoomsResponse> =
  z
    .object({
      clean_rooms: z
        .array(z.lazy(() => unmarshalCleanRoomSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRooms: d.clean_rooms,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalNotebookVersionReviewSchema: z.ZodType<NotebookVersionReview> =
  z
    .object({
      etag: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      review_state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      etag: d.etag,
      reviewState: d.review_state,
      comment: d.comment,
    }));

export const unmarshalPartitionSpecificationSchema: z.ZodType<PartitionSpecification> =
  z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPartitionSpecification_PartitionSchema: z.ZodType<PartitionSpecification_Partition> =
  z
    .object({
      values: z
        .array(
          z.lazy(
            () => unmarshalPartitionSpecification_Partition_PartitionValueSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      values: d.values,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalPartitionSpecification_Partition_PartitionValueSchema: z.ZodType<PartitionSpecification_Partition_PartitionValue> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_property_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      op: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      recipientPropertyKey: d.recipient_property_key,
      op: d.op,
    }));

export const unmarshalPolicyFunctionArgumentSchema: z.ZodType<PolicyFunctionArgument> =
  z
    .object({
      column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      constant: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d => [d.column, d.constant].filter(v => v !== undefined).length <= 1,
      {message: 'PolicyFunctionArgument.Arg: multiple oneof members set'}
    )
    .transform(d => ({
      arg:
        d.column !== undefined
          ? {$case: 'column' as const, column: d.column}
          : d.constant !== undefined
            ? {$case: 'constant' as const, constant: d.constant}
            : undefined,
    }));

export const unmarshalUpdateCleanRoomAssetRequestSchema: z.ZodType<UpdateCleanRoomAssetRequest> =
  z
    .object({
      clean_room_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      asset: z
        .lazy(() => unmarshalCleanRoomAssetSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      cleanRoomName: d.clean_room_name,
      asset: d.asset,
    }));

export const unmarshalUpdateCleanRoomAutoApprovalRuleRequestSchema: z.ZodType<UpdateCleanRoomAutoApprovalRuleRequest> =
  z
    .object({
      auto_approval_rule: z
        .lazy(() => unmarshalCleanRoomAutoApprovalRuleSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      autoApprovalRule: d.auto_approval_rule,
    }));

export const unmarshalUpdateCleanRoomRequestSchema: z.ZodType<UpdateCleanRoomRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      clean_room: z
        .lazy(() => unmarshalCleanRoomSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      cleanRoom: d.clean_room,
    }));

export const marshalCleanRoomSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    remoteDetailedInfo: z
      .lazy(() => marshalCleanRoomRemoteDetailSchema)
      .optional(),
    owner: z.string().optional(),
    comment: z.string().optional(),
    createdAt: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    status: z.string().optional(),
    localCollaboratorAlias: z.string().optional(),
    outputCatalog: z.lazy(() => marshalCleanRoomOutputCatalogSchema).optional(),
    accessRestricted: z.string().optional(),
    enableSharedOutput: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    remote_detailed_info: d.remoteDetailedInfo,
    owner: d.owner,
    comment: d.comment,
    created_at: d.createdAt,
    updated_at: d.updatedAt,
    status: d.status,
    local_collaborator_alias: d.localCollaboratorAlias,
    output_catalog: d.outputCatalog,
    access_restricted: d.accessRestricted,
    enable_shared_output: d.enableSharedOutput,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoom_StatusSchema: z.ZodType = z.object({});

export const marshalCleanRoomAssetSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    name: z.string().optional(),
    assetType: z.string().optional(),
    addedAt: z.bigint().optional(),
    status: z.string().optional(),
    ownerCollaboratorAlias: z.string().optional(),
    localDetails: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('tableLocalDetails'),
          tableLocalDetails: z.lazy(
            () => marshalCleanRoomAsset_TableLocalDetailsSchema
          ),
        }),
        z.object({
          $case: z.literal('volumeLocalDetails'),
          volumeLocalDetails: z.lazy(
            () => marshalCleanRoomAsset_VolumeLocalDetailsSchema
          ),
        }),
        z.object({
          $case: z.literal('viewLocalDetails'),
          viewLocalDetails: z.lazy(
            () => marshalCleanRoomAsset_ViewLocalDetailsSchema
          ),
        }),
        z.object({
          $case: z.literal('foreignTableLocalDetails'),
          foreignTableLocalDetails: z.lazy(
            () => marshalCleanRoomAsset_ForeignTableLocalDetailsSchema
          ),
        }),
      ])
      .optional(),
    details: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('table'),
          table: z.lazy(() => marshalCleanRoomAsset_TableSchema),
        }),
        z.object({
          $case: z.literal('notebook'),
          notebook: z.lazy(() => marshalCleanRoomAsset_NotebookSchema),
        }),
        z.object({
          $case: z.literal('view'),
          view: z.lazy(() => marshalCleanRoomAsset_ViewSchema),
        }),
        z.object({
          $case: z.literal('foreignTable'),
          foreignTable: z.lazy(() => marshalCleanRoomAsset_ForeignTableSchema),
        }),
        z.object({
          $case: z.literal('jarAnalysis'),
          jarAnalysis: z.lazy(() => marshalCleanRoomAsset_JarAnalysisSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    name: d.name,
    asset_type: d.assetType,
    added_at: d.addedAt,
    status: d.status,
    owner_collaborator_alias: d.ownerCollaboratorAlias,
    ...(d.localDetails?.$case === 'tableLocalDetails' && {
      table_local_details: d.localDetails.tableLocalDetails,
    }),
    ...(d.localDetails?.$case === 'volumeLocalDetails' && {
      volume_local_details: d.localDetails.volumeLocalDetails,
    }),
    ...(d.localDetails?.$case === 'viewLocalDetails' && {
      view_local_details: d.localDetails.viewLocalDetails,
    }),
    ...(d.localDetails?.$case === 'foreignTableLocalDetails' && {
      foreign_table_local_details: d.localDetails.foreignTableLocalDetails,
    }),
    ...(d.details?.$case === 'table' && {table: d.details.table}),
    ...(d.details?.$case === 'notebook' && {notebook: d.details.notebook}),
    ...(d.details?.$case === 'view' && {view: d.details.view}),
    ...(d.details?.$case === 'foreignTable' && {
      foreign_table: d.details.foreignTable,
    }),
    ...(d.details?.$case === 'jarAnalysis' && {
      jar_analysis: d.details.jarAnalysis,
    }),
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_ForeignTableSchema: z.ZodType = z
  .object({
    columns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
  })
  .transform(d => ({
    columns: d.columns,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_ForeignTableLocalDetailsSchema: z.ZodType = z
  .object({
    localName: z.string().optional(),
  })
  .transform(d => ({
    local_name: d.localName,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_JarAnalysisSchema: z.ZodType = z
  .object({
    etag: z.string().optional(),
    description: z.string().optional(),
    runnerCollaboratorAliases: z.array(z.string()).optional(),
    reviews: z
      .array(z.lazy(() => marshalCleanRoomJarAnalysisReviewSchema))
      .optional(),
    reviewState: z.string().optional(),
    mainClassName: z.string().optional(),
    centralJarFilePaths: z.array(z.string()).optional(),
    environmentVersion: z.string().optional(),
  })
  .transform(d => ({
    etag: d.etag,
    description: d.description,
    runner_collaborator_aliases: d.runnerCollaboratorAliases,
    reviews: d.reviews,
    review_state: d.reviewState,
    main_class_name: d.mainClassName,
    central_jar_file_paths: d.centralJarFilePaths,
    environment_version: d.environmentVersion,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_NotebookSchema: z.ZodType = z
  .object({
    notebookContent: z.string().optional(),
    etag: z.string().optional(),
    runnerCollaboratorAliases: z.array(z.string()).optional(),
    reviews: z
      .array(z.lazy(() => marshalCleanRoomNotebookReviewSchema))
      .optional(),
    reviewState: z.string().optional(),
    description: z.string().optional(),
    environmentVersion: z.string().optional(),
  })
  .transform(d => ({
    notebook_content: d.notebookContent,
    etag: d.etag,
    runner_collaborator_aliases: d.runnerCollaboratorAliases,
    reviews: d.reviews,
    review_state: d.reviewState,
    description: d.description,
    environment_version: d.environmentVersion,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_StatusSchema: z.ZodType = z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_TableSchema: z.ZodType = z
  .object({
    columns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
  })
  .transform(d => ({
    columns: d.columns,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_TableLocalDetailsSchema: z.ZodType = z
  .object({
    localName: z.string().optional(),
    partitions: z
      .array(z.lazy(() => marshalPartitionSpecification_PartitionSchema))
      .optional(),
  })
  .transform(d => ({
    local_name: d.localName,
    partitions: d.partitions,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_ViewSchema: z.ZodType = z
  .object({
    columns: z.array(z.lazy(() => marshalColumnInfoSchema)).optional(),
  })
  .transform(d => ({
    columns: d.columns,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_ViewLocalDetailsSchema: z.ZodType = z
  .object({
    localName: z.string().optional(),
  })
  .transform(d => ({
    local_name: d.localName,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomAsset_VolumeLocalDetailsSchema: z.ZodType = z
  .object({
    localName: z.string().optional(),
  })
  .transform(d => ({
    local_name: d.localName,
  }));

export const marshalCleanRoomAutoApprovalRuleSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    ruleId: z.string().optional(),
    ruleOwnerCollaboratorAlias: z.string().optional(),
    authors: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('authorCollaboratorAlias'),
          authorCollaboratorAlias: z.string(),
        }),
        z.object({$case: z.literal('authorScope'), authorScope: z.string()}),
      ])
      .optional(),
    runners: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('runnerCollaboratorAlias'),
          runnerCollaboratorAlias: z.string(),
        }),
      ])
      .optional(),
    createdAt: z.bigint().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    rule_id: d.ruleId,
    rule_owner_collaborator_alias: d.ruleOwnerCollaboratorAlias,
    ...(d.authors?.$case === 'authorCollaboratorAlias' && {
      author_collaborator_alias: d.authors.authorCollaboratorAlias,
    }),
    ...(d.authors?.$case === 'authorScope' && {
      author_scope: d.authors.authorScope,
    }),
    ...(d.runners?.$case === 'runnerCollaboratorAlias' && {
      runner_collaborator_alias: d.runners.runnerCollaboratorAlias,
    }),
    created_at: d.createdAt,
  }));

export const marshalCleanRoomCollaboratorSchema: z.ZodType = z
  .object({
    globalMetastoreId: z.string().optional(),
    organizationName: z.string().optional(),
    inviteRecipientWorkspaceId: z.bigint().optional(),
    inviteRecipientEmail: z.string().optional(),
    collaboratorAlias: z.string().optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    global_metastore_id: d.globalMetastoreId,
    organization_name: d.organizationName,
    invite_recipient_workspace_id: d.inviteRecipientWorkspaceId,
    invite_recipient_email: d.inviteRecipientEmail,
    collaborator_alias: d.collaboratorAlias,
    display_name: d.displayName,
  }));

export const marshalCleanRoomJarAnalysisReviewSchema: z.ZodType = z
  .object({
    reviewerCollaboratorAlias: z.string().optional(),
    createdAtMillis: z.bigint().optional(),
    reviewState: z.string().optional(),
    comment: z.string().optional(),
    reviewSubReason: z.string().optional(),
  })
  .transform(d => ({
    reviewer_collaborator_alias: d.reviewerCollaboratorAlias,
    created_at_millis: d.createdAtMillis,
    review_state: d.reviewState,
    comment: d.comment,
    review_sub_reason: d.reviewSubReason,
  }));

export const marshalCleanRoomNotebookReviewSchema: z.ZodType = z
  .object({
    reviewerCollaboratorAlias: z.string().optional(),
    createdAtMillis: z.bigint().optional(),
    reviewState: z.string().optional(),
    comment: z.string().optional(),
    reviewSubReason: z.string().optional(),
  })
  .transform(d => ({
    reviewer_collaborator_alias: d.reviewerCollaboratorAlias,
    created_at_millis: d.createdAtMillis,
    review_state: d.reviewState,
    comment: d.comment,
    review_sub_reason: d.reviewSubReason,
  }));

export const marshalCleanRoomNotebookTaskRunSchema: z.ZodType = z
  .object({
    notebookName: z.string().optional(),
    startTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    notebookJobRunState: z
      .lazy(() => marshalCleanRoomTaskRunStateSchema)
      .optional(),
    collaboratorJobRunInfo: z
      .lazy(() => marshalCollaboratorJobRunInfoSchema)
      .optional(),
    outputSchemaName: z.string().optional(),
    outputSchemaExpirationTime: z.bigint().optional(),
    notebookEtag: z.string().optional(),
    notebookUpdatedAt: z.bigint().optional(),
    sharedOutputSchemaName: z.string().optional(),
    sharedOutputSchemaExpirationTime: z.bigint().optional(),
  })
  .transform(d => ({
    notebook_name: d.notebookName,
    start_time: d.startTime,
    run_duration: d.runDuration,
    notebook_job_run_state: d.notebookJobRunState,
    collaborator_job_run_info: d.collaboratorJobRunInfo,
    output_schema_name: d.outputSchemaName,
    output_schema_expiration_time: d.outputSchemaExpirationTime,
    notebook_etag: d.notebookEtag,
    notebook_updated_at: d.notebookUpdatedAt,
    shared_output_schema_name: d.sharedOutputSchemaName,
    shared_output_schema_expiration_time: d.sharedOutputSchemaExpirationTime,
  }));

export const marshalCleanRoomOutputCatalogSchema: z.ZodType = z
  .object({
    status: z.string().optional(),
    catalogName: z.string().optional(),
  })
  .transform(d => ({
    status: d.status,
    catalog_name: d.catalogName,
  }));

export const marshalCleanRoomRemoteDetailSchema: z.ZodType = z
  .object({
    centralCleanRoomId: z.string().optional(),
    cloudVendor: z.string().optional(),
    region: z.string().optional(),
    collaborators: z
      .array(z.lazy(() => marshalCleanRoomCollaboratorSchema))
      .optional(),
    creator: z.lazy(() => marshalCleanRoomCollaboratorSchema).optional(),
    egressNetworkPolicy: z
      .lazy(() => marshalEgressNetworkPolicySchema)
      .optional(),
    complianceSecurityProfile: z
      .lazy(() => marshalComplianceSecurityProfileSchema)
      .optional(),
    enableSharedOutput: z.boolean().optional(),
    packageProviderCollaboratorAlias: z.string().optional(),
  })
  .transform(d => ({
    central_clean_room_id: d.centralCleanRoomId,
    cloud_vendor: d.cloudVendor,
    region: d.region,
    collaborators: d.collaborators,
    creator: d.creator,
    egress_network_policy: d.egressNetworkPolicy,
    compliance_security_profile: d.complianceSecurityProfile,
    enable_shared_output: d.enableSharedOutput,
    package_provider_collaborator_alias: d.packageProviderCollaboratorAlias,
  }));

export const marshalCleanRoomTaskRunSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    taskType: z.string().optional(),
    startTime: z.bigint().optional(),
    runDuration: z.bigint().optional(),
    taskRunState: z.lazy(() => marshalCleanRoomTaskRunStateSchema).optional(),
    collaboratorJobRunInfo: z
      .lazy(() => marshalCollaboratorJobRunInfoSchema)
      .optional(),
    outputInfo: z
      .lazy(() => marshalCleanRoomTaskRun_OutputInfoSchema)
      .optional(),
    analysisDetails: z
      .lazy(() => marshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema)
      .optional(),
    sharedOutputInfo: z
      .lazy(() => marshalCleanRoomTaskRun_OutputInfoSchema)
      .optional(),
  })
  .transform(d => ({
    name: d.name,
    task_type: d.taskType,
    start_time: d.startTime,
    run_duration: d.runDuration,
    task_run_state: d.taskRunState,
    collaborator_job_run_info: d.collaboratorJobRunInfo,
    output_info: d.outputInfo,
    analysis_details: d.analysisDetails,
    shared_output_info: d.sharedOutputInfo,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema: z.ZodType =
  z
    .object({
      etag: z.string().optional(),
      updatedAt: z.bigint().optional(),
    })
    .transform(d => ({
      etag: d.etag,
      updated_at: d.updatedAt,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalCleanRoomTaskRun_OutputInfoSchema: z.ZodType = z
  .object({
    outputSchemaName: z.string().optional(),
    outputSchemaExpirationTime: z.bigint().optional(),
  })
  .transform(d => ({
    output_schema_name: d.outputSchemaName,
    output_schema_expiration_time: d.outputSchemaExpirationTime,
  }));

export const marshalCleanRoomTaskRunStateSchema: z.ZodType = z
  .object({
    lifeCycleState: z.string().optional(),
    resultState: z.string().optional(),
  })
  .transform(d => ({
    life_cycle_state: d.lifeCycleState,
    result_state: d.resultState,
  }));

export const marshalCollaboratorJobRunInfoSchema: z.ZodType = z
  .object({
    collaboratorJobId: z.bigint().optional(),
    collaboratorJobRunId: z.bigint().optional(),
    collaboratorTaskRunId: z.bigint().optional(),
    collaboratorWorkspaceId: z.bigint().optional(),
    collaboratorAlias: z.string().optional(),
  })
  .transform(d => ({
    collaborator_job_id: d.collaboratorJobId,
    collaborator_job_run_id: d.collaboratorJobRunId,
    collaborator_task_run_id: d.collaboratorTaskRunId,
    collaborator_workspace_id: d.collaboratorWorkspaceId,
    collaborator_alias: d.collaboratorAlias,
  }));

export const marshalColumnInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    typeText: z.string().optional(),
    typeName: z.string().optional(),
    position: z.number().int().optional(),
    typePrecision: z.number().int().optional(),
    typeScale: z.number().int().optional(),
    typeIntervalType: z.string().optional(),
    typeJson: z.string().optional(),
    comment: z.string().optional(),
    nullable: z.boolean().optional(),
    partitionIndex: z.number().int().optional(),
    mask: z.lazy(() => marshalColumnMaskSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    type_text: d.typeText,
    type_name: d.typeName,
    position: d.position,
    type_precision: d.typePrecision,
    type_scale: d.typeScale,
    type_interval_type: d.typeIntervalType,
    type_json: d.typeJson,
    comment: d.comment,
    nullable: d.nullable,
    partition_index: d.partitionIndex,
    mask: d.mask,
  }));

export const marshalColumnMaskSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    usingColumnNames: z.array(z.string()).optional(),
    usingArguments: z
      .array(z.lazy(() => marshalPolicyFunctionArgumentSchema))
      .optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    using_column_names: d.usingColumnNames,
    using_arguments: d.usingArguments,
  }));

export const marshalComplianceSecurityProfileSchema: z.ZodType = z
  .object({
    isEnabled: z.boolean().optional(),
    complianceStandards: z.array(z.string()).optional(),
  })
  .transform(d => ({
    is_enabled: d.isEnabled,
    compliance_standards: d.complianceStandards,
  }));

export const marshalCreateCleanRoomAssetRequestSchema: z.ZodType = z
  .object({
    asset: z.lazy(() => marshalCleanRoomAssetSchema).optional(),
  })
  .transform(d => ({
    asset: d.asset,
  }));

export const marshalCreateCleanRoomAssetReviewRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    name: z.string().optional(),
    assetType: z.string().optional(),
    review: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookReview'),
          notebookReview: z.lazy(() => marshalNotebookVersionReviewSchema),
        }),
        z.object({
          $case: z.literal('jarAnalysisReview'),
          jarAnalysisReview: z.lazy(
            () => marshalJarAnalysisVersionReviewSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    name: d.name,
    asset_type: d.assetType,
    ...(d.review?.$case === 'notebookReview' && {
      notebook_review: d.review.notebookReview,
    }),
    ...(d.review?.$case === 'jarAnalysisReview' && {
      jar_analysis_review: d.review.jarAnalysisReview,
    }),
  }));

export const marshalCreateCleanRoomAssetReviewResponseSchema: z.ZodType = z
  .object({
    notebookReviews: z
      .array(z.lazy(() => marshalCleanRoomNotebookReviewSchema))
      .optional(),
    jarAnalysisReviews: z
      .array(z.lazy(() => marshalCleanRoomJarAnalysisReviewSchema))
      .optional(),
    reviewState: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('notebookReviewState'),
          notebookReviewState: z.string(),
        }),
        z.object({
          $case: z.literal('jarAnalysisReviewState'),
          jarAnalysisReviewState: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    notebook_reviews: d.notebookReviews,
    jar_analysis_reviews: d.jarAnalysisReviews,
    ...(d.reviewState?.$case === 'notebookReviewState' && {
      notebook_review_state: d.reviewState.notebookReviewState,
    }),
    ...(d.reviewState?.$case === 'jarAnalysisReviewState' && {
      jar_analysis_review_state: d.reviewState.jarAnalysisReviewState,
    }),
  }));

export const marshalCreateCleanRoomAutoApprovalRuleRequestSchema: z.ZodType = z
  .object({
    autoApprovalRule: z
      .lazy(() => marshalCleanRoomAutoApprovalRuleSchema)
      .optional(),
  })
  .transform(d => ({
    auto_approval_rule: d.autoApprovalRule,
  }));

export const marshalCreateCleanRoomOutputCatalogRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    outputCatalog: z.lazy(() => marshalCleanRoomOutputCatalogSchema).optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    output_catalog: d.outputCatalog,
  }));

export const marshalCreateCleanRoomOutputCatalogResponseSchema: z.ZodType = z
  .object({
    outputCatalog: z.lazy(() => marshalCleanRoomOutputCatalogSchema).optional(),
  })
  .transform(d => ({
    output_catalog: d.outputCatalog,
  }));

export const marshalCreateCleanRoomRequestSchema: z.ZodType = z
  .object({
    cleanRoom: z.lazy(() => marshalCleanRoomSchema).optional(),
  })
  .transform(d => ({
    clean_room: d.cleanRoom,
  }));

export const marshalDeleteCleanRoomAssetRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    assetType: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    asset_type: d.assetType,
    name: d.name,
  }));

export const marshalDeleteCleanRoomAssetResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteCleanRoomAutoApprovalRuleRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    ruleId: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    rule_id: d.ruleId,
  }));

export const marshalDeleteCleanRoomRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalEgressNetworkPolicySchema: z.ZodType = z
  .object({
    internetAccess: z
      .lazy(() => marshalEgressNetworkPolicy_InternetAccessPolicySchema)
      .optional(),
  })
  .transform(d => ({
    internet_access: d.internetAccess,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_InternetAccessPolicySchema: z.ZodType =
  z
    .object({
      restrictionMode: z.string().optional(),
      allowedInternetDestinations: z
        .array(
          z.lazy(
            () =>
              marshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema
          )
        )
        .optional(),
      allowedStorageDestinations: z
        .array(
          z.lazy(
            () =>
              marshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema
          )
        )
        .optional(),
      logOnlyMode: z
        .lazy(
          () =>
            marshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema
        )
        .optional(),
    })
    .transform(d => ({
      restriction_mode: d.restrictionMode,
      allowed_internet_destinations: d.allowedInternetDestinations,
      allowed_storage_destinations: d.allowedStorageDestinations,
      log_only_mode: d.logOnlyMode,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema: z.ZodType =
  z
    .object({
      destination: z.string().optional(),
      type: z.string().optional(),
      protocol: z.string().optional(),
    })
    .transform(d => ({
      destination: d.destination,
      type: d.type,
      protocol: d.protocol,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema: z.ZodType =
  z
    .object({
      logOnlyModeType: z.string().optional(),
      workloads: z.array(z.string()).optional(),
    })
    .transform(d => ({
      log_only_mode_type: d.logOnlyModeType,
      workloads: d.workloads,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema: z.ZodType =
  z
    .object({
      bucketName: z.string().optional(),
      region: z.string().optional(),
      type: z.string().optional(),
      azureStorageAccount: z.string().optional(),
      allowedPaths: z.array(z.string()).optional(),
      azureStorageService: z.string().optional(),
      azureDnsZone: z.string().optional(),
      azureContainer: z.string().optional(),
    })
    .transform(d => ({
      bucket_name: d.bucketName,
      region: d.region,
      type: d.type,
      azure_storage_account: d.azureStorageAccount,
      allowed_paths: d.allowedPaths,
      azure_storage_service: d.azureStorageService,
      azure_dns_zone: d.azureDnsZone,
      azure_container: d.azureContainer,
    }));

export const marshalGetCleanRoomAssetRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    assetType: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    asset_type: d.assetType,
    name: d.name,
  }));

export const marshalGetCleanRoomAssetRevisionRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    name: z.string().optional(),
    assetType: z.string().optional(),
    etag: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    name: d.name,
    asset_type: d.assetType,
    etag: d.etag,
  }));

export const marshalGetCleanRoomAutoApprovalRuleRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    ruleId: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    rule_id: d.ruleId,
  }));

export const marshalGetCleanRoomRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalJarAnalysisVersionReviewSchema: z.ZodType = z
  .object({
    etag: z.string().optional(),
    reviewState: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    etag: d.etag,
    review_state: d.reviewState,
    comment: d.comment,
  }));

export const marshalListCleanRoomAssetRevisionsRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    name: z.string().optional(),
    assetType: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    name: d.name,
    asset_type: d.assetType,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomAssetRevisionsResponseSchema: z.ZodType = z
  .object({
    revisions: z.array(z.lazy(() => marshalCleanRoomAssetSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    revisions: d.revisions,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCleanRoomAssetsRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomAssetsResponseSchema: z.ZodType = z
  .object({
    assets: z.array(z.lazy(() => marshalCleanRoomAssetSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    assets: d.assets,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCleanRoomAutoApprovalRulesRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomAutoApprovalRulesResponseSchema: z.ZodType = z
  .object({
    rules: z
      .array(z.lazy(() => marshalCleanRoomAutoApprovalRuleSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    rules: d.rules,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCleanRoomNotebookTaskRunsRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    notebookName: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    notebook_name: d.notebookName,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomNotebookTaskRunsResponseSchema: z.ZodType = z
  .object({
    runs: z
      .array(z.lazy(() => marshalCleanRoomNotebookTaskRunSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    runs: d.runs,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCleanRoomTaskRunsRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    name: z.string().optional(),
    taskType: z.string().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    name: d.name,
    task_type: d.taskType,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomTaskRunsResponseSchema: z.ZodType = z
  .object({
    runs: z.array(z.lazy(() => marshalCleanRoomTaskRunSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    runs: d.runs,
    next_page_token: d.nextPageToken,
  }));

export const marshalListCleanRoomsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListCleanRoomsResponseSchema: z.ZodType = z
  .object({
    cleanRooms: z.array(z.lazy(() => marshalCleanRoomSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    clean_rooms: d.cleanRooms,
    next_page_token: d.nextPageToken,
  }));

export const marshalNotebookVersionReviewSchema: z.ZodType = z
  .object({
    etag: z.string().optional(),
    reviewState: z.string().optional(),
    comment: z.string().optional(),
  })
  .transform(d => ({
    etag: d.etag,
    review_state: d.reviewState,
    comment: d.comment,
  }));

export const marshalPartitionSpecificationSchema: z.ZodType = z.object({});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPartitionSpecification_PartitionSchema: z.ZodType = z
  .object({
    values: z
      .array(
        z.lazy(
          () => marshalPartitionSpecification_Partition_PartitionValueSchema
        )
      )
      .optional(),
  })
  .transform(d => ({
    values: d.values,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalPartitionSpecification_Partition_PartitionValueSchema: z.ZodType =
  z
    .object({
      name: z.string().optional(),
      value: z.string().optional(),
      recipientPropertyKey: z.string().optional(),
      op: z.string().optional(),
    })
    .transform(d => ({
      name: d.name,
      value: d.value,
      recipient_property_key: d.recipientPropertyKey,
      op: d.op,
    }));

export const marshalPolicyFunctionArgumentSchema: z.ZodType = z
  .object({
    arg: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('column'), column: z.string()}),
        z.object({$case: z.literal('constant'), constant: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.arg?.$case === 'column' && {column: d.arg.column}),
    ...(d.arg?.$case === 'constant' && {constant: d.arg.constant}),
  }));

export const marshalUpdateCleanRoomAssetRequestSchema: z.ZodType = z
  .object({
    cleanRoomName: z.string().optional(),
    asset: z.lazy(() => marshalCleanRoomAssetSchema).optional(),
  })
  .transform(d => ({
    clean_room_name: d.cleanRoomName,
    asset: d.asset,
  }));

export const marshalUpdateCleanRoomAutoApprovalRuleRequestSchema: z.ZodType = z
  .object({
    autoApprovalRule: z
      .lazy(() => marshalCleanRoomAutoApprovalRuleSchema)
      .optional(),
  })
  .transform(d => ({
    auto_approval_rule: d.autoApprovalRule,
  }));

export const marshalUpdateCleanRoomRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    cleanRoom: z.lazy(() => marshalCleanRoomSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    clean_room: d.cleanRoom,
  }));

/** Converts CleanRoom messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoom = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoom): string =>
    jsonBigint.stringify(marshalCleanRoomSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoom =>
    unmarshalCleanRoomSchema.parse(parseJson(json)),
};

/** Converts CleanRoom_Status messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoom_Status = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoom_Status): string =>
    jsonBigint.stringify(marshalCleanRoom_StatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoom_Status =>
    unmarshalCleanRoom_StatusSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset): string =>
    jsonBigint.stringify(marshalCleanRoomAssetSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset =>
    unmarshalCleanRoomAssetSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_ForeignTable messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_ForeignTable = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_ForeignTable): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_ForeignTableSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_ForeignTable =>
    unmarshalCleanRoomAsset_ForeignTableSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_ForeignTableLocalDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_ForeignTableLocalDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_ForeignTableLocalDetails): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_ForeignTableLocalDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_ForeignTableLocalDetails =>
    unmarshalCleanRoomAsset_ForeignTableLocalDetailsSchema.parse(
      parseJson(json)
    ),
};

/** Converts CleanRoomAsset_JarAnalysis messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_JarAnalysis = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_JarAnalysis): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_JarAnalysisSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_JarAnalysis =>
    unmarshalCleanRoomAsset_JarAnalysisSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_Notebook messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_Notebook = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_Notebook): string =>
    jsonBigint.stringify(marshalCleanRoomAsset_NotebookSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_Notebook =>
    unmarshalCleanRoomAsset_NotebookSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_Status messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_Status = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_Status): string =>
    jsonBigint.stringify(marshalCleanRoomAsset_StatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_Status =>
    unmarshalCleanRoomAsset_StatusSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_Table messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_Table = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_Table): string =>
    jsonBigint.stringify(marshalCleanRoomAsset_TableSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_Table =>
    unmarshalCleanRoomAsset_TableSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_TableLocalDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_TableLocalDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_TableLocalDetails): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_TableLocalDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_TableLocalDetails =>
    unmarshalCleanRoomAsset_TableLocalDetailsSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_View messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_View = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_View): string =>
    jsonBigint.stringify(marshalCleanRoomAsset_ViewSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_View =>
    unmarshalCleanRoomAsset_ViewSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_ViewLocalDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_ViewLocalDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_ViewLocalDetails): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_ViewLocalDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_ViewLocalDetails =>
    unmarshalCleanRoomAsset_ViewLocalDetailsSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAsset_VolumeLocalDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAsset_VolumeLocalDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAsset_VolumeLocalDetails): string =>
    jsonBigint.stringify(
      marshalCleanRoomAsset_VolumeLocalDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAsset_VolumeLocalDetails =>
    unmarshalCleanRoomAsset_VolumeLocalDetailsSchema.parse(parseJson(json)),
};

/** Converts CleanRoomAutoApprovalRule messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomAutoApprovalRule = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomAutoApprovalRule): string =>
    jsonBigint.stringify(marshalCleanRoomAutoApprovalRuleSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomAutoApprovalRule =>
    unmarshalCleanRoomAutoApprovalRuleSchema.parse(parseJson(json)),
};

/** Converts CleanRoomCollaborator messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomCollaborator = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomCollaborator): string =>
    jsonBigint.stringify(marshalCleanRoomCollaboratorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomCollaborator =>
    unmarshalCleanRoomCollaboratorSchema.parse(parseJson(json)),
};

/** Converts CleanRoomJarAnalysisReview messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomJarAnalysisReview = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomJarAnalysisReview): string =>
    jsonBigint.stringify(
      marshalCleanRoomJarAnalysisReviewSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomJarAnalysisReview =>
    unmarshalCleanRoomJarAnalysisReviewSchema.parse(parseJson(json)),
};

/** Converts CleanRoomNotebookReview messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomNotebookReview = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomNotebookReview): string =>
    jsonBigint.stringify(marshalCleanRoomNotebookReviewSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomNotebookReview =>
    unmarshalCleanRoomNotebookReviewSchema.parse(parseJson(json)),
};

/** Converts CleanRoomNotebookTaskRun messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomNotebookTaskRun = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomNotebookTaskRun): string =>
    jsonBigint.stringify(marshalCleanRoomNotebookTaskRunSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomNotebookTaskRun =>
    unmarshalCleanRoomNotebookTaskRunSchema.parse(parseJson(json)),
};

/** Converts CleanRoomOutputCatalog messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomOutputCatalog = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomOutputCatalog): string =>
    jsonBigint.stringify(marshalCleanRoomOutputCatalogSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomOutputCatalog =>
    unmarshalCleanRoomOutputCatalogSchema.parse(parseJson(json)),
};

/** Converts CleanRoomRemoteDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomRemoteDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomRemoteDetail): string =>
    jsonBigint.stringify(marshalCleanRoomRemoteDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomRemoteDetail =>
    unmarshalCleanRoomRemoteDetailSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRun messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRun = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRun): string =>
    jsonBigint.stringify(marshalCleanRoomTaskRunSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRun =>
    unmarshalCleanRoomTaskRunSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRun_CleanRoomTaskAnalysisDetails messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRun_CleanRoomTaskAnalysisDetails = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRun_CleanRoomTaskAnalysisDetails): string =>
    jsonBigint.stringify(
      marshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRun_CleanRoomTaskAnalysisDetails =>
    unmarshalCleanRoomTaskRun_CleanRoomTaskAnalysisDetailsSchema.parse(
      parseJson(json)
    ),
};

/** Converts CleanRoomTaskRun_OutputInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRun_OutputInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRun_OutputInfo): string =>
    jsonBigint.stringify(
      marshalCleanRoomTaskRun_OutputInfoSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRun_OutputInfo =>
    unmarshalCleanRoomTaskRun_OutputInfoSchema.parse(parseJson(json)),
};

/** Converts CleanRoomTaskRunState messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CleanRoomTaskRunState = {
  /** Returns the JSON of the message. */
  toJson: (message: CleanRoomTaskRunState): string =>
    jsonBigint.stringify(marshalCleanRoomTaskRunStateSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CleanRoomTaskRunState =>
    unmarshalCleanRoomTaskRunStateSchema.parse(parseJson(json)),
};

/** Converts CollaboratorJobRunInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CollaboratorJobRunInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CollaboratorJobRunInfo): string =>
    jsonBigint.stringify(marshalCollaboratorJobRunInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CollaboratorJobRunInfo =>
    unmarshalCollaboratorJobRunInfoSchema.parse(parseJson(json)),
};

/** Converts ColumnInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnInfo): string =>
    jsonBigint.stringify(marshalColumnInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnInfo =>
    unmarshalColumnInfoSchema.parse(parseJson(json)),
};

/** Converts ColumnMask messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnMask = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnMask): string =>
    jsonBigint.stringify(marshalColumnMaskSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ColumnMask =>
    unmarshalColumnMaskSchema.parse(parseJson(json)),
};

/** Converts ComplianceSecurityProfile messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComplianceSecurityProfile = {
  /** Returns the JSON of the message. */
  toJson: (message: ComplianceSecurityProfile): string =>
    jsonBigint.stringify(marshalComplianceSecurityProfileSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComplianceSecurityProfile =>
    unmarshalComplianceSecurityProfileSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomAssetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomAssetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomAssetRequest): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomAssetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomAssetRequest =>
    unmarshalCreateCleanRoomAssetRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomAssetReviewRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomAssetReviewRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomAssetReviewRequest): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomAssetReviewRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomAssetReviewRequest =>
    unmarshalCreateCleanRoomAssetReviewRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomAssetReviewResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomAssetReviewResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomAssetReviewResponse): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomAssetReviewResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomAssetReviewResponse =>
    unmarshalCreateCleanRoomAssetReviewResponseSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomAutoApprovalRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomAutoApprovalRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomAutoApprovalRuleRequest): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomAutoApprovalRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomAutoApprovalRuleRequest =>
    unmarshalCreateCleanRoomAutoApprovalRuleRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateCleanRoomOutputCatalogRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomOutputCatalogRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomOutputCatalogRequest): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomOutputCatalogRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomOutputCatalogRequest =>
    unmarshalCreateCleanRoomOutputCatalogRequestSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomOutputCatalogResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomOutputCatalogResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomOutputCatalogResponse): string =>
    jsonBigint.stringify(
      marshalCreateCleanRoomOutputCatalogResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomOutputCatalogResponse =>
    unmarshalCreateCleanRoomOutputCatalogResponseSchema.parse(parseJson(json)),
};

/** Converts CreateCleanRoomRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCleanRoomRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCleanRoomRequest): string =>
    jsonBigint.stringify(marshalCreateCleanRoomRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCleanRoomRequest =>
    unmarshalCreateCleanRoomRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCleanRoomAssetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCleanRoomAssetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCleanRoomAssetRequest): string =>
    jsonBigint.stringify(
      marshalDeleteCleanRoomAssetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCleanRoomAssetRequest =>
    unmarshalDeleteCleanRoomAssetRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteCleanRoomAssetResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCleanRoomAssetResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCleanRoomAssetResponse): string =>
    jsonBigint.stringify(
      marshalDeleteCleanRoomAssetResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCleanRoomAssetResponse =>
    unmarshalDeleteCleanRoomAssetResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteCleanRoomAutoApprovalRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCleanRoomAutoApprovalRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCleanRoomAutoApprovalRuleRequest): string =>
    jsonBigint.stringify(
      marshalDeleteCleanRoomAutoApprovalRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCleanRoomAutoApprovalRuleRequest =>
    unmarshalDeleteCleanRoomAutoApprovalRuleRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteCleanRoomRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCleanRoomRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCleanRoomRequest): string =>
    jsonBigint.stringify(marshalDeleteCleanRoomRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCleanRoomRequest =>
    unmarshalDeleteCleanRoomRequestSchema.parse(parseJson(json)),
};

/** Converts EgressNetworkPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: EgressNetworkPolicy): string =>
    jsonBigint.stringify(marshalEgressNetworkPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EgressNetworkPolicy =>
    unmarshalEgressNetworkPolicySchema.parse(parseJson(json)),
};

/** Converts EgressNetworkPolicy_InternetAccessPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_InternetAccessPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: EgressNetworkPolicy_InternetAccessPolicy): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_InternetAccessPolicySchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EgressNetworkPolicy_InternetAccessPolicy =>
    unmarshalEgressNetworkPolicy_InternetAccessPolicySchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_InternetAccessPolicy_InternetDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_InternetAccessPolicy_InternetDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_InternetAccessPolicy_InternetDestination
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_InternetAccessPolicy_InternetDestination =>
    unmarshalEgressNetworkPolicy_InternetAccessPolicy_InternetDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_InternetAccessPolicy_LogOnlyMode =>
    unmarshalEgressNetworkPolicy_InternetAccessPolicy_LogOnlyModeSchema.parse(
      parseJson(json)
    ),
};

/** Converts EgressNetworkPolicy_InternetAccessPolicy_StorageDestination messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EgressNetworkPolicy_InternetAccessPolicy_StorageDestination = {
  /** Returns the JSON of the message. */
  toJson: (
    message: EgressNetworkPolicy_InternetAccessPolicy_StorageDestination
  ): string =>
    jsonBigint.stringify(
      marshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): EgressNetworkPolicy_InternetAccessPolicy_StorageDestination =>
    unmarshalEgressNetworkPolicy_InternetAccessPolicy_StorageDestinationSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetCleanRoomAssetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCleanRoomAssetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCleanRoomAssetRequest): string =>
    jsonBigint.stringify(marshalGetCleanRoomAssetRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCleanRoomAssetRequest =>
    unmarshalGetCleanRoomAssetRequestSchema.parse(parseJson(json)),
};

/** Converts GetCleanRoomAssetRevisionRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCleanRoomAssetRevisionRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCleanRoomAssetRevisionRequest): string =>
    jsonBigint.stringify(
      marshalGetCleanRoomAssetRevisionRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCleanRoomAssetRevisionRequest =>
    unmarshalGetCleanRoomAssetRevisionRequestSchema.parse(parseJson(json)),
};

/** Converts GetCleanRoomAutoApprovalRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCleanRoomAutoApprovalRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCleanRoomAutoApprovalRuleRequest): string =>
    jsonBigint.stringify(
      marshalGetCleanRoomAutoApprovalRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCleanRoomAutoApprovalRuleRequest =>
    unmarshalGetCleanRoomAutoApprovalRuleRequestSchema.parse(parseJson(json)),
};

/** Converts GetCleanRoomRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCleanRoomRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCleanRoomRequest): string =>
    jsonBigint.stringify(marshalGetCleanRoomRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCleanRoomRequest =>
    unmarshalGetCleanRoomRequestSchema.parse(parseJson(json)),
};

/** Converts JarAnalysisVersionReview messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const JarAnalysisVersionReview = {
  /** Returns the JSON of the message. */
  toJson: (message: JarAnalysisVersionReview): string =>
    jsonBigint.stringify(marshalJarAnalysisVersionReviewSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): JarAnalysisVersionReview =>
    unmarshalJarAnalysisVersionReviewSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAssetRevisionsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAssetRevisionsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAssetRevisionsRequest): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAssetRevisionsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAssetRevisionsRequest =>
    unmarshalListCleanRoomAssetRevisionsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAssetRevisionsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAssetRevisionsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAssetRevisionsResponse): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAssetRevisionsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAssetRevisionsResponse =>
    unmarshalListCleanRoomAssetRevisionsResponseSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAssetsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAssetsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAssetsRequest): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAssetsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAssetsRequest =>
    unmarshalListCleanRoomAssetsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAssetsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAssetsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAssetsResponse): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAssetsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAssetsResponse =>
    unmarshalListCleanRoomAssetsResponseSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAutoApprovalRulesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAutoApprovalRulesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAutoApprovalRulesRequest): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAutoApprovalRulesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAutoApprovalRulesRequest =>
    unmarshalListCleanRoomAutoApprovalRulesRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomAutoApprovalRulesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomAutoApprovalRulesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomAutoApprovalRulesResponse): string =>
    jsonBigint.stringify(
      marshalListCleanRoomAutoApprovalRulesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomAutoApprovalRulesResponse =>
    unmarshalListCleanRoomAutoApprovalRulesResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListCleanRoomNotebookTaskRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomNotebookTaskRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomNotebookTaskRunsRequest): string =>
    jsonBigint.stringify(
      marshalListCleanRoomNotebookTaskRunsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomNotebookTaskRunsRequest =>
    unmarshalListCleanRoomNotebookTaskRunsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomNotebookTaskRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomNotebookTaskRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomNotebookTaskRunsResponse): string =>
    jsonBigint.stringify(
      marshalListCleanRoomNotebookTaskRunsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomNotebookTaskRunsResponse =>
    unmarshalListCleanRoomNotebookTaskRunsResponseSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomTaskRunsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomTaskRunsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomTaskRunsRequest): string =>
    jsonBigint.stringify(
      marshalListCleanRoomTaskRunsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomTaskRunsRequest =>
    unmarshalListCleanRoomTaskRunsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomTaskRunsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomTaskRunsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomTaskRunsResponse): string =>
    jsonBigint.stringify(
      marshalListCleanRoomTaskRunsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomTaskRunsResponse =>
    unmarshalListCleanRoomTaskRunsResponseSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomsRequest): string =>
    jsonBigint.stringify(marshalListCleanRoomsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomsRequest =>
    unmarshalListCleanRoomsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCleanRoomsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCleanRoomsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCleanRoomsResponse): string =>
    jsonBigint.stringify(marshalListCleanRoomsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCleanRoomsResponse =>
    unmarshalListCleanRoomsResponseSchema.parse(parseJson(json)),
};

/** Converts NotebookVersionReview messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NotebookVersionReview = {
  /** Returns the JSON of the message. */
  toJson: (message: NotebookVersionReview): string =>
    jsonBigint.stringify(marshalNotebookVersionReviewSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NotebookVersionReview =>
    unmarshalNotebookVersionReviewSchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification): string =>
    jsonBigint.stringify(marshalPartitionSpecificationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification =>
    unmarshalPartitionSpecificationSchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification_Partition messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification_Partition = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification_Partition): string =>
    jsonBigint.stringify(
      marshalPartitionSpecification_PartitionSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification_Partition =>
    unmarshalPartitionSpecification_PartitionSchema.parse(parseJson(json)),
};

/** Converts PartitionSpecification_Partition_PartitionValue messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PartitionSpecification_Partition_PartitionValue = {
  /** Returns the JSON of the message. */
  toJson: (message: PartitionSpecification_Partition_PartitionValue): string =>
    jsonBigint.stringify(
      marshalPartitionSpecification_Partition_PartitionValueSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PartitionSpecification_Partition_PartitionValue =>
    unmarshalPartitionSpecification_Partition_PartitionValueSchema.parse(
      parseJson(json)
    ),
};

/** Converts PolicyFunctionArgument messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PolicyFunctionArgument = {
  /** Returns the JSON of the message. */
  toJson: (message: PolicyFunctionArgument): string =>
    jsonBigint.stringify(marshalPolicyFunctionArgumentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PolicyFunctionArgument =>
    unmarshalPolicyFunctionArgumentSchema.parse(parseJson(json)),
};

/** Converts UpdateCleanRoomAssetRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCleanRoomAssetRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCleanRoomAssetRequest): string =>
    jsonBigint.stringify(
      marshalUpdateCleanRoomAssetRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCleanRoomAssetRequest =>
    unmarshalUpdateCleanRoomAssetRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateCleanRoomAutoApprovalRuleRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCleanRoomAutoApprovalRuleRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCleanRoomAutoApprovalRuleRequest): string =>
    jsonBigint.stringify(
      marshalUpdateCleanRoomAutoApprovalRuleRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCleanRoomAutoApprovalRuleRequest =>
    unmarshalUpdateCleanRoomAutoApprovalRuleRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateCleanRoomRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCleanRoomRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCleanRoomRequest): string =>
    jsonBigint.stringify(marshalUpdateCleanRoomRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCleanRoomRequest =>
    unmarshalUpdateCleanRoomRequestSchema.parse(parseJson(json)),
};
