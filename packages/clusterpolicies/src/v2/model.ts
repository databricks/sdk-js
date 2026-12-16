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
export const ListOrder = {
  DESC: 'DESC',
  ASC: 'ASC',
} as const;
export type ListOrder =
  | (typeof ListOrder)[keyof typeof ListOrder]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PolicySortColumn = {
  /** Sort result list by policy creation time. */
  POLICY_CREATION_TIME: 'POLICY_CREATION_TIME',
  /** Sort result list by policy name. */
  POLICY_NAME: 'POLICY_NAME',
} as const;
export type PolicySortColumn =
  | (typeof PolicySortColumn)[keyof typeof PolicySortColumn]
  | (string & {});

/** T-shirt size for Spark executor limits. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const TshirtSize = {
  /** Default value; no rate limit specified. */
  T_SHIRT_SIZE_UNSPECIFIED: 'T_SHIRT_SIZE_UNSPECIFIED',
  /** Small Spark executor limit. */
  T_SHIRT_SIZE_SMALL: 'T_SHIRT_SIZE_SMALL',
  /** Medium Spark executor limit. */
  T_SHIRT_SIZE_MEDIUM: 'T_SHIRT_SIZE_MEDIUM',
  /** Large Spark executor limit. */
  T_SHIRT_SIZE_LARGE: 'T_SHIRT_SIZE_LARGE',
  /** Extra-large Spark executor limit. */
  T_SHIRT_SIZE_X_LARGE: 'T_SHIRT_SIZE_X_LARGE',
  /** Double extra-large Spark executor limit. */
  T_SHIRT_SIZE_2X_LARGE: 'T_SHIRT_SIZE_2X_LARGE',
  /** Triple extra-large Spark executor limit. */
  T_SHIRT_SIZE_3X_LARGE: 'T_SHIRT_SIZE_3X_LARGE',
  /** Quadruple extra-large Spark executor limit. */
  T_SHIRT_SIZE_4X_LARGE: 'T_SHIRT_SIZE_4X_LARGE',
} as const;
export type TshirtSize =
  | (typeof TshirtSize)[keyof typeof TshirtSize]
  | (string & {});

/**
 * Compute products allowed by a policy and their product-specific constraints. At least one
 * product must be set.
 */
export interface AllowedComputeProducts {
  /** Constraints for serverless automated compute. Absence disallows automated compute. */
  automated?: AutomatedConstraints | undefined;
  /** Constraints for Lakebase instances. Absence disallows Lakebase. */
  lakebase?: LakebaseConstraints | undefined;
}

/** Constraints applied to serverless automated workloads by a compute policy. */
export interface AutomatedConstraints {
  /** Maximum per-workload Spark executor allocation. Absence imposes no limit. */
  perWorkloadMax?: RateLimitConfig | undefined;
}

/**
 * A compute policy resource. A workspace-scoped policy that allows one or more compute products,
 * each with product-specific constraints.
 */
export interface ComputePolicy {
  /** The unique identifier of the compute policy (UUID). Server-assigned on create. */
  computePolicyId?: string | undefined;
  /** The display name of the compute policy. */
  displayName?: string | undefined;
  /**
   * The compute products allowed by this policy and their constraints. At least one product must
   * be set.
   */
  allowedComputeProducts?: AllowedComputeProducts | undefined;
  /**
   * User-defined key/value tags on the compute policy, provided at creation and validated.
   * unified-tagging is the system of record for tag assignments.
   */
  tags?: Record<string, string> | undefined;
  /**
   * Whether this is the workspace default policy for its single allowed compute product. Default
   * policies are system-provisioned and cannot be deleted or renamed.
   */
  isDefault?: boolean | undefined;
  /** The creation timestamp. */
  createTime?: Temporal.Instant | undefined;
  /** Whether the calling user has use permission on this compute policy. */
  canUse?: boolean | undefined;
  /**
   * Whether the calling user has manage permission on this compute policy. Manage includes use, so
   * can_use is also true whenever this is true.
   */
  canManage?: boolean | undefined;
}

/** Request to create a custom compute policy. */
export interface CreateComputePolicyRequest {
  /** The compute policy to create. */
  computePolicy?: ComputePolicy | undefined;
}

export interface CreatePolicyRequest {
  /**
   * Cluster Policy name requested by the user. This has to be unique. Length must be between 1 and 100
   * characters.
   */
  name?: string | undefined;
  /** Policy definition document expressed in [Databricks Cluster Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html). */
  definition?: string | undefined;
  /** Additional human-readable description of the cluster policy. */
  description?: string | undefined;
  /**
   * ID of the policy family. The cluster policy's policy definition inherits the policy
   * family's policy definition.
   *
   * Cannot be used with `definition`. Use `policy_family_definition_overrides` instead to
   * customize the policy definition.
   */
  policyFamilyId?: string | undefined;
  /**
   * Policy definition JSON document expressed in [Databricks Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html).
   * The JSON document must be passed as a string and cannot be embedded in the requests.
   *
   * You can use this to customize the policy definition inherited from the policy family.
   * Policy rules specified here are merged into the inherited policy definition.
   */
  policyFamilyDefinitionOverrides?: string | undefined;
  /** Max number of clusters per user that can be active using this policy. If not present, there is no max limit. */
  maxClustersPerUser?: bigint | undefined;
  /** A list of libraries to be installed on the next cluster restart that uses this policy. The maximum number of libraries is 500. */
  libraries?: Library[] | undefined;
}

export interface CreatePolicyResponse {
  /** Canonical unique identifier for the cluster policy. */
  policyId?: string | undefined;
}

/**
 * Request to delete a custom compute policy by ID. Automated compute follows the serverless compute
 * recovery period. Repeating a completed Lakebase deletion returns NOT_FOUND
 * and preserves Automated compute restored afterward.
 */
export interface DeleteComputePolicyRequest {
  /** The ID of the compute policy to delete. */
  computePolicyId?: string | undefined;
}

export interface DeletePolicyRequest {
  /** The ID of the policy to delete. */
  policyId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePolicyResponse {}

export interface EditPolicyRequest {
  /** The ID of the policy to update. */
  policyId?: string | undefined;
  /**
   * Cluster Policy name requested by the user. This has to be unique. Length must be between 1 and 100
   * characters.
   */
  name?: string | undefined;
  /** Policy definition document expressed in [Databricks Cluster Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html). */
  definition?: string | undefined;
  /** Additional human-readable description of the cluster policy. */
  description?: string | undefined;
  /**
   * ID of the policy family. The cluster policy's policy definition inherits the policy
   * family's policy definition.
   *
   * Cannot be used with `definition`. Use `policy_family_definition_overrides` instead to
   * customize the policy definition.
   */
  policyFamilyId?: string | undefined;
  /**
   * Policy definition JSON document expressed in [Databricks Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html).
   * The JSON document must be passed as a string and cannot be embedded in the requests.
   *
   * You can use this to customize the policy definition inherited from the policy family.
   * Policy rules specified here are merged into the inherited policy definition.
   */
  policyFamilyDefinitionOverrides?: string | undefined;
  /** Max number of clusters per user that can be active using this policy. If not present, there is no max limit. */
  maxClustersPerUser?: bigint | undefined;
  /** A list of libraries to be installed on the next cluster restart that uses this policy. The maximum number of libraries is 500. */
  libraries?: Library[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EditPolicyResponse {}

/** Request to get a compute policy by ID. */
export interface GetComputePolicyRequest {
  /** The ID of the compute policy to retrieve. */
  computePolicyId?: string | undefined;
}

export interface GetPolicyRequest {
  /** Canonical unique identifier for the Cluster Policy. */
  policyId?: string | undefined;
}

/** Constraints applied to Lakebase instances by a compute policy. */
export interface LakebaseConstraints {
  /** Maximum capacity units permitted per instance. Absence imposes no limit. */
  maxCapacityUnitsPerInstance?: bigint | undefined;
  /** Maximum idle time in minutes before scale-to-zero. Absence imposes no requirement. */
  maxIdleMinutesBeforeScaleToZero?: bigint | undefined;
}

/** A library to install on a cluster. Exactly one of the library-type fields must be set. */
export interface Library {
  lib?:
    | {
        $case: 'jar';
        /**
         * URI of the JAR library to install. Supported URIs include Workspace paths, Unity Catalog Volumes paths, and S3 URIs.
         * For example: `{ "jar": "/Workspace/path/to/library.jar" }`, `{ "jar" : "/Volumes/path/to/library.jar" }` or
         * `{ "jar": "s3://my-bucket/library.jar" }`.
         * If S3 is used, please make sure the cluster has read access on the library. You may need to
         * launch the cluster with an IAM role to access the S3 URI.
         */
        jar: string;
      }
    | {
        $case: 'egg';
        /**
         * Deprecated: Installing Python egg files is not supported in Databricks Runtime 14.0 and above.
         * Use a wheel (`whl`) or a PyPI package (`pypi`) instead. The value is the URI of the egg file
         * to install.
         */
        egg: string;
      }
    | {
        $case: 'pypi';
        /**
         * Specification of a PyPI library to be installed. For example:
         * `{ "package": "simplejson" }`
         */
        pypi: PythonPyPiLibrary;
      }
    | {
        $case: 'maven';
        /**
         * Specification of a maven library to be installed. For example:
         * `{ "coordinates": "org.jsoup:jsoup:1.7.2" }`
         */
        maven: MavenLibrary;
      }
    | {
        $case: 'cran';
        /** Specification of a CRAN library to be installed. */
        cran: RCranLibrary;
      }
    | {
        $case: 'whl';
        /**
         * URI of the wheel library to install. Supported URIs include Workspace paths, Unity Catalog Volumes paths, and S3 URIs.
         * For example: `{ "whl": "/Workspace/path/to/library.whl" }`, `{ "whl" : "/Volumes/path/to/library.whl" }` or
         * `{ "whl": "s3://my-bucket/library.whl" }`.
         * If S3 is used, please make sure the cluster has read access on the library. You may need to
         * launch the cluster with an IAM role to access the S3 URI.
         */
        whl: string;
      }
    | {
        $case: 'requirements';
        /**
         * URI of the requirements.txt file to install. Only Workspace paths and Unity Catalog Volumes paths are supported.
         * For example: `{ "requirements": "/Workspace/path/to/requirements.txt" }` or `{ "requirements" : "/Volumes/path/to/requirements.txt" }`.
         * Installing a requirements file requires Databricks Runtime 15.0 or above.
         */
        requirements: string;
      }
    | undefined;
}

/** Request to list compute policies in a workspace. */
export interface ListComputePoliciesRequest {
  /**
   * Maximum number of policies to return per response. Unset or zero defaults to 100. The server
   * caps requests above 150.
   */
  pageSize?: number | undefined;
  /** Token for cursor-based pagination. */
  pageToken?: string | undefined;
}

/** Response for listing compute policies. */
export interface ListComputePoliciesResponse {
  /** The list of compute policies. */
  computePolicies?: ComputePolicy[] | undefined;
  /** Token for the next page of results. Empty if no more results. */
  nextPageToken?: string | undefined;
}

export interface ListPoliciesRequest {
  /**
   * The order in which the policies get listed.
   * * `DESC` - Sort result list in descending order.
   * * `ASC` - Sort result list in ascending order.
   */
  sortOrder?: ListOrder | undefined;
  /**
   * The cluster policy attribute to sort by.
   * * `POLICY_CREATION_TIME` - Sort result list by policy creation time.
   * * `POLICY_NAME` - Sort result list by policy name.
   */
  sortColumn?: PolicySortColumn | undefined;
}

export interface ListPoliciesResponse {
  /** List of policies. */
  policies?: Policy[] | undefined;
}

/** Request to list serverless computes in a workspace. */
export interface ListServerlessComputesRequest {
  /**
   * Maximum number of computes to return per response. Unset or zero defaults
   * to 100. The server caps requests above 150 to bound per-request RBAC fan-out.
   */
  pageSize?: number | undefined;
  /** Token for cursor-based pagination. */
  pageToken?: string | undefined;
}

/** Response for listing serverless computes. */
export interface ListServerlessComputesResponse {
  /** The list of serverless computes. */
  serverlessComputes?: ServerlessCompute[] | undefined;
  /** Token for the next page of results. Empty if no more results. */
  nextPageToken?: string | undefined;
}

export interface MavenLibrary {
  /** Gradle-style maven coordinates. For example: "org.jsoup:jsoup:1.7.2". */
  coordinates?: string | undefined;
  /**
   * Maven repo to install the Maven package from. If omitted, both Maven Central Repository
   * and Spark Packages are searched.
   */
  repo?: string | undefined;
  /**
   * List of dependencies to exclude. For example: `["slf4j:slf4j", "*:hadoop-client"]`.
   *
   * Maven dependency exclusions:
   * https://maven.apache.org/guides/introduction/introduction-to-optional-and-excludes-dependencies.html.
   */
  exclusions?: string[] | undefined;
}

/** Describes a Cluster Policy entity. */
export interface Policy {
  /** Canonical unique identifier for the Cluster Policy. */
  policyId?: string | undefined;
  /**
   * Creator user name.
   * The field won't be included in the response if the user has already been deleted.
   */
  creatorUserName?: string | undefined;
  /** Creation time. The timestamp (in millisecond) when this Cluster Policy was created. */
  createdAtTimestamp?: bigint | undefined;
  /**
   * If true, policy is a default policy created and managed by <Databricks>.
   * Default policies cannot be deleted, and their policy families cannot be changed.
   */
  isDefault?: boolean | undefined;
  /**
   * Cluster Policy name requested by the user. This has to be unique. Length must be between 1 and 100
   * characters.
   */
  name?: string | undefined;
  /** Policy definition document expressed in [Databricks Cluster Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html). */
  definition?: string | undefined;
  /** Additional human-readable description of the cluster policy. */
  description?: string | undefined;
  /**
   * ID of the policy family. The cluster policy's policy definition inherits the policy
   * family's policy definition.
   *
   * Cannot be used with `definition`. Use `policy_family_definition_overrides` instead to
   * customize the policy definition.
   */
  policyFamilyId?: string | undefined;
  /**
   * Policy definition JSON document expressed in [Databricks Policy Definition Language](https://docs.databricks.com/administration-guide/clusters/policy-definition.html).
   * The JSON document must be passed as a string and cannot be embedded in the requests.
   *
   * You can use this to customize the policy definition inherited from the policy family.
   * Policy rules specified here are merged into the inherited policy definition.
   */
  policyFamilyDefinitionOverrides?: string | undefined;
  /** Max number of clusters per user that can be active using this policy. If not present, there is no max limit. */
  maxClustersPerUser?: bigint | undefined;
  /** A list of libraries to be installed on the next cluster restart that uses this policy. The maximum number of libraries is 500. */
  libraries?: Library[] | undefined;
}

export interface PythonPyPiLibrary {
  /**
   * The name of the PyPI package to install. An optional exact version specification is also
   * supported. Examples: "simplejson" and "simplejson==3.8.0".
   */
  package?: string | undefined;
  /**
   * The repository where the package can be found. If not specified, the default pip index is
   * used.
   */
  repo?: string | undefined;
}

export interface RCranLibrary {
  /** The name of the CRAN package to install. */
  package?: string | undefined;
  /** The repository where the package can be found. If not specified, the default CRAN repo is used. */
  repo?: string | undefined;
}

/** Rate-limit configuration for serverless compute workloads. */
export interface RateLimitConfig {
  tShirtSize?: TshirtSize | undefined;
  /**
   * Proto enum name of t_shirt_size (e.g. T_SHIRT_SIZE_SMALL). Output-only; derived
   * on read so a minting client that does not know a new enum value can still put
   * the name on the cost-control token.
   */
  tShirtSizeName?: string | undefined;
}

/** A serverless compute resource. */
export interface ServerlessCompute {
  /** The unique identifier of the serverless compute (UUID). */
  serverlessComputeId?: string | undefined;
  /** The display name of the serverless compute. */
  name?: string | undefined;
  /**
   * Whether this is the workspace default compute for its compute_type.
   * Default computes are system-provisioned and cannot be deleted or renamed.
   */
  isDefault?: boolean | undefined;
  /** The creation timestamp. */
  createTime?: Temporal.Instant | undefined;
  /** Whether the calling user has UseServerlessComputePermission on this compute. */
  canUse?: boolean | undefined;
  /** Whether the calling user has ManageServerlessComputePermission on this compute. */
  canManage?: boolean | undefined;
}

/** Request to update a custom compute policy. */
export interface UpdateComputePolicyRequest {
  /**
   * The compute policy to update. `compute_policy.compute_policy_id` identifies which policy to
   * update; only the fields named in `update_mask` are applied.
   */
  computePolicy?: ComputePolicy | undefined;
  /**
   * Fields to update, relative to `compute_policy`. Must contain at least one path; the supported
   * paths are `display_name` and `allowed_compute_products`. Updating `allowed_compute_products`
   * replaces the complete product set and each supplied product's constraints. Omitted products
   * are removed; with Unified Compute Policy enabled but product replacement disabled, they are
   * preserved instead. An empty arm clears that product's limits; an absent or empty products
   * object is invalid. Removed Automated compute follows its recovery period.
   * Nested masks and wildcards are unsupported.
   * `display_name` cannot be cleared: if it is in the mask it must be non-empty.
   */
  updateMask?: FieldMask<ComputePolicy> | undefined;
}

export const unmarshalAllowedComputeProductsSchema: z.ZodType<AllowedComputeProducts> =
  z
    .object({
      automated: z
        .lazy(() => unmarshalAutomatedConstraintsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      lakebase: z
        .lazy(() => unmarshalLakebaseConstraintsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      automated: d.automated,
      lakebase: d.lakebase,
    }));

export const unmarshalAutomatedConstraintsSchema: z.ZodType<AutomatedConstraints> =
  z
    .object({
      per_workload_max: z
        .lazy(() => unmarshalRateLimitConfigSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      perWorkloadMax: d.per_workload_max,
    }));

export const unmarshalComputePolicySchema: z.ZodType<ComputePolicy> = z
  .object({
    compute_policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    allowed_compute_products: z
      .lazy(() => unmarshalAllowedComputeProductsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .record(z.string(), z.string())
      .nullish()
      .transform(v => v ?? undefined),
    is_default: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    can_use: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    can_manage: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    computePolicyId: d.compute_policy_id,
    displayName: d.display_name,
    allowedComputeProducts: d.allowed_compute_products,
    tags: d.tags,
    isDefault: d.is_default,
    createTime: d.create_time,
    canUse: d.can_use,
    canManage: d.can_manage,
  }));

export const unmarshalCreateComputePolicyRequestSchema: z.ZodType<CreateComputePolicyRequest> =
  z
    .object({
      compute_policy: z
        .lazy(() => unmarshalComputePolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      computePolicy: d.compute_policy,
    }));

export const unmarshalCreatePolicyRequestSchema: z.ZodType<CreatePolicyRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      definition: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      description: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy_family_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy_family_definition_overrides: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      max_clusters_per_user: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      libraries: z
        .array(z.lazy(() => unmarshalLibrarySchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      definition: d.definition,
      description: d.description,
      policyFamilyId: d.policy_family_id,
      policyFamilyDefinitionOverrides: d.policy_family_definition_overrides,
      maxClustersPerUser: d.max_clusters_per_user,
      libraries: d.libraries,
    }));

export const unmarshalCreatePolicyResponseSchema: z.ZodType<CreatePolicyResponse> =
  z
    .object({
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyId: d.policy_id,
    }));

export const unmarshalDeleteComputePolicyRequestSchema: z.ZodType<DeleteComputePolicyRequest> =
  z
    .object({
      compute_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      computePolicyId: d.compute_policy_id,
    }));

export const unmarshalDeletePolicyRequestSchema: z.ZodType<DeletePolicyRequest> =
  z
    .object({
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyId: d.policy_id,
    }));

export const unmarshalDeletePolicyResponseSchema: z.ZodType<DeletePolicyResponse> =
  z.object({});

export const unmarshalEditPolicyRequestSchema: z.ZodType<EditPolicyRequest> = z
  .object({
    policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    definition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_family_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_family_definition_overrides: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    max_clusters_per_user: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    policyId: d.policy_id,
    name: d.name,
    definition: d.definition,
    description: d.description,
    policyFamilyId: d.policy_family_id,
    policyFamilyDefinitionOverrides: d.policy_family_definition_overrides,
    maxClustersPerUser: d.max_clusters_per_user,
    libraries: d.libraries,
  }));

export const unmarshalEditPolicyResponseSchema: z.ZodType<EditPolicyResponse> =
  z.object({});

export const unmarshalGetComputePolicyRequestSchema: z.ZodType<GetComputePolicyRequest> =
  z
    .object({
      compute_policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      computePolicyId: d.compute_policy_id,
    }));

export const unmarshalGetPolicyRequestSchema: z.ZodType<GetPolicyRequest> = z
  .object({
    policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    policyId: d.policy_id,
  }));

export const unmarshalLakebaseConstraintsSchema: z.ZodType<LakebaseConstraints> =
  z
    .object({
      max_capacity_units_per_instance: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      max_idle_minutes_before_scale_to_zero: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      maxCapacityUnitsPerInstance: d.max_capacity_units_per_instance,
      maxIdleMinutesBeforeScaleToZero: d.max_idle_minutes_before_scale_to_zero,
    }));

export const unmarshalLibrarySchema: z.ZodType<Library> = z
  .object({
    jar: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    egg: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pypi: z
      .lazy(() => unmarshalPythonPyPiLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    maven: z
      .lazy(() => unmarshalMavenLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    cran: z
      .lazy(() => unmarshalRCranLibrarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    whl: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    requirements: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.jar, d.egg, d.pypi, d.maven, d.cran, d.whl, d.requirements].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'Library.Lib: multiple oneof members set'}
  )
  .transform(d => ({
    lib:
      d.jar !== undefined
        ? {$case: 'jar' as const, jar: d.jar}
        : d.egg !== undefined
          ? {$case: 'egg' as const, egg: d.egg}
          : d.pypi !== undefined
            ? {$case: 'pypi' as const, pypi: d.pypi}
            : d.maven !== undefined
              ? {$case: 'maven' as const, maven: d.maven}
              : d.cran !== undefined
                ? {$case: 'cran' as const, cran: d.cran}
                : d.whl !== undefined
                  ? {$case: 'whl' as const, whl: d.whl}
                  : d.requirements !== undefined
                    ? {
                        $case: 'requirements' as const,
                        requirements: d.requirements,
                      }
                    : undefined,
  }));

export const unmarshalListComputePoliciesRequestSchema: z.ZodType<ListComputePoliciesRequest> =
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

export const unmarshalListComputePoliciesResponseSchema: z.ZodType<ListComputePoliciesResponse> =
  z
    .object({
      compute_policies: z
        .array(z.lazy(() => unmarshalComputePolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      computePolicies: d.compute_policies,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPoliciesRequestSchema: z.ZodType<ListPoliciesRequest> =
  z
    .object({
      sort_order: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      sort_column: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sortOrder: d.sort_order,
      sortColumn: d.sort_column,
    }));

export const unmarshalListPoliciesResponseSchema: z.ZodType<ListPoliciesResponse> =
  z
    .object({
      policies: z
        .array(z.lazy(() => unmarshalPolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policies: d.policies,
    }));

export const unmarshalListServerlessComputesRequestSchema: z.ZodType<ListServerlessComputesRequest> =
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

export const unmarshalListServerlessComputesResponseSchema: z.ZodType<ListServerlessComputesResponse> =
  z
    .object({
      serverless_computes: z
        .array(z.lazy(() => unmarshalServerlessComputeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      serverlessComputes: d.serverless_computes,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalMavenLibrarySchema: z.ZodType<MavenLibrary> = z
  .object({
    coordinates: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    exclusions: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    coordinates: d.coordinates,
    repo: d.repo,
    exclusions: d.exclusions,
  }));

export const unmarshalPolicySchema: z.ZodType<Policy> = z
  .object({
    policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    creator_user_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at_timestamp: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    is_default: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    definition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_family_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_family_definition_overrides: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    max_clusters_per_user: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    libraries: z
      .array(z.lazy(() => unmarshalLibrarySchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    policyId: d.policy_id,
    creatorUserName: d.creator_user_name,
    createdAtTimestamp: d.created_at_timestamp,
    isDefault: d.is_default,
    name: d.name,
    definition: d.definition,
    description: d.description,
    policyFamilyId: d.policy_family_id,
    policyFamilyDefinitionOverrides: d.policy_family_definition_overrides,
    maxClustersPerUser: d.max_clusters_per_user,
    libraries: d.libraries,
  }));

export const unmarshalPythonPyPiLibrarySchema: z.ZodType<PythonPyPiLibrary> = z
  .object({
    package: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const unmarshalRCranLibrarySchema: z.ZodType<RCranLibrary> = z
  .object({
    package: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const unmarshalRateLimitConfigSchema: z.ZodType<RateLimitConfig> = z
  .object({
    t_shirt_size: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    t_shirt_size_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tShirtSize: d.t_shirt_size,
    tShirtSizeName: d.t_shirt_size_name,
  }));

export const unmarshalServerlessComputeSchema: z.ZodType<ServerlessCompute> = z
  .object({
    serverless_compute_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_default: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    can_use: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    can_manage: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    serverlessComputeId: d.serverless_compute_id,
    name: d.name,
    isDefault: d.is_default,
    createTime: d.create_time,
    canUse: d.can_use,
    canManage: d.can_manage,
  }));

export const unmarshalUpdateComputePolicyRequestSchema: z.ZodType<UpdateComputePolicyRequest> =
  z
    .object({
      compute_policy: z
        .lazy(() => unmarshalComputePolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<ComputePolicy>(s, computePolicyFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      computePolicy: d.compute_policy,
      updateMask: d.update_mask,
    }));

export const marshalAllowedComputeProductsSchema: z.ZodType = z
  .object({
    automated: z.lazy(() => marshalAutomatedConstraintsSchema).optional(),
    lakebase: z.lazy(() => marshalLakebaseConstraintsSchema).optional(),
  })
  .transform(d => ({
    automated: d.automated,
    lakebase: d.lakebase,
  }));

export const marshalAutomatedConstraintsSchema: z.ZodType = z
  .object({
    perWorkloadMax: z.lazy(() => marshalRateLimitConfigSchema).optional(),
  })
  .transform(d => ({
    per_workload_max: d.perWorkloadMax,
  }));

export const marshalComputePolicySchema: z.ZodType = z
  .object({
    computePolicyId: z.string().optional(),
    displayName: z.string().optional(),
    allowedComputeProducts: z
      .lazy(() => marshalAllowedComputeProductsSchema)
      .optional(),
    tags: z.record(z.string(), z.string()).optional(),
    isDefault: z.boolean().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    canUse: z.boolean().optional(),
    canManage: z.boolean().optional(),
  })
  .transform(d => ({
    compute_policy_id: d.computePolicyId,
    display_name: d.displayName,
    allowed_compute_products: d.allowedComputeProducts,
    tags: d.tags,
    is_default: d.isDefault,
    create_time: d.createTime,
    can_use: d.canUse,
    can_manage: d.canManage,
  }));

export const marshalCreateComputePolicyRequestSchema: z.ZodType = z
  .object({
    computePolicy: z.lazy(() => marshalComputePolicySchema).optional(),
  })
  .transform(d => ({
    compute_policy: d.computePolicy,
  }));

export const marshalCreatePolicyRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    definition: z.string().optional(),
    description: z.string().optional(),
    policyFamilyId: z.string().optional(),
    policyFamilyDefinitionOverrides: z.string().optional(),
    maxClustersPerUser: z.bigint().optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
  })
  .transform(d => ({
    name: d.name,
    definition: d.definition,
    description: d.description,
    policy_family_id: d.policyFamilyId,
    policy_family_definition_overrides: d.policyFamilyDefinitionOverrides,
    max_clusters_per_user: d.maxClustersPerUser,
    libraries: d.libraries,
  }));

export const marshalCreatePolicyResponseSchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
  }));

export const marshalDeleteComputePolicyRequestSchema: z.ZodType = z
  .object({
    computePolicyId: z.string().optional(),
  })
  .transform(d => ({
    compute_policy_id: d.computePolicyId,
  }));

export const marshalDeletePolicyRequestSchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
  }));

export const marshalDeletePolicyResponseSchema: z.ZodType = z.object({});

export const marshalEditPolicyRequestSchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
    name: z.string().optional(),
    definition: z.string().optional(),
    description: z.string().optional(),
    policyFamilyId: z.string().optional(),
    policyFamilyDefinitionOverrides: z.string().optional(),
    maxClustersPerUser: z.bigint().optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
    name: d.name,
    definition: d.definition,
    description: d.description,
    policy_family_id: d.policyFamilyId,
    policy_family_definition_overrides: d.policyFamilyDefinitionOverrides,
    max_clusters_per_user: d.maxClustersPerUser,
    libraries: d.libraries,
  }));

export const marshalEditPolicyResponseSchema: z.ZodType = z.object({});

export const marshalGetComputePolicyRequestSchema: z.ZodType = z
  .object({
    computePolicyId: z.string().optional(),
  })
  .transform(d => ({
    compute_policy_id: d.computePolicyId,
  }));

export const marshalGetPolicyRequestSchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
  }));

export const marshalLakebaseConstraintsSchema: z.ZodType = z
  .object({
    maxCapacityUnitsPerInstance: z.bigint().optional(),
    maxIdleMinutesBeforeScaleToZero: z.bigint().optional(),
  })
  .transform(d => ({
    max_capacity_units_per_instance: d.maxCapacityUnitsPerInstance,
    max_idle_minutes_before_scale_to_zero: d.maxIdleMinutesBeforeScaleToZero,
  }));

export const marshalLibrarySchema: z.ZodType = z
  .object({
    lib: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('jar'), jar: z.string()}),
        z.object({$case: z.literal('egg'), egg: z.string()}),
        z.object({
          $case: z.literal('pypi'),
          pypi: z.lazy(() => marshalPythonPyPiLibrarySchema),
        }),
        z.object({
          $case: z.literal('maven'),
          maven: z.lazy(() => marshalMavenLibrarySchema),
        }),
        z.object({
          $case: z.literal('cran'),
          cran: z.lazy(() => marshalRCranLibrarySchema),
        }),
        z.object({$case: z.literal('whl'), whl: z.string()}),
        z.object({$case: z.literal('requirements'), requirements: z.string()}),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.lib?.$case === 'jar' && {jar: d.lib.jar}),
    ...(d.lib?.$case === 'egg' && {egg: d.lib.egg}),
    ...(d.lib?.$case === 'pypi' && {pypi: d.lib.pypi}),
    ...(d.lib?.$case === 'maven' && {maven: d.lib.maven}),
    ...(d.lib?.$case === 'cran' && {cran: d.lib.cran}),
    ...(d.lib?.$case === 'whl' && {whl: d.lib.whl}),
    ...(d.lib?.$case === 'requirements' && {requirements: d.lib.requirements}),
  }));

export const marshalListComputePoliciesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListComputePoliciesResponseSchema: z.ZodType = z
  .object({
    computePolicies: z
      .array(z.lazy(() => marshalComputePolicySchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    compute_policies: d.computePolicies,
    next_page_token: d.nextPageToken,
  }));

export const marshalListPoliciesRequestSchema: z.ZodType = z
  .object({
    sortOrder: z.string().optional(),
    sortColumn: z.string().optional(),
  })
  .transform(d => ({
    sort_order: d.sortOrder,
    sort_column: d.sortColumn,
  }));

export const marshalListPoliciesResponseSchema: z.ZodType = z
  .object({
    policies: z.array(z.lazy(() => marshalPolicySchema)).optional(),
  })
  .transform(d => ({
    policies: d.policies,
  }));

export const marshalListServerlessComputesRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListServerlessComputesResponseSchema: z.ZodType = z
  .object({
    serverlessComputes: z
      .array(z.lazy(() => marshalServerlessComputeSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    serverless_computes: d.serverlessComputes,
    next_page_token: d.nextPageToken,
  }));

export const marshalMavenLibrarySchema: z.ZodType = z
  .object({
    coordinates: z.string().optional(),
    repo: z.string().optional(),
    exclusions: z.array(z.string()).optional(),
  })
  .transform(d => ({
    coordinates: d.coordinates,
    repo: d.repo,
    exclusions: d.exclusions,
  }));

export const marshalPolicySchema: z.ZodType = z
  .object({
    policyId: z.string().optional(),
    creatorUserName: z.string().optional(),
    createdAtTimestamp: z.bigint().optional(),
    isDefault: z.boolean().optional(),
    name: z.string().optional(),
    definition: z.string().optional(),
    description: z.string().optional(),
    policyFamilyId: z.string().optional(),
    policyFamilyDefinitionOverrides: z.string().optional(),
    maxClustersPerUser: z.bigint().optional(),
    libraries: z.array(z.lazy(() => marshalLibrarySchema)).optional(),
  })
  .transform(d => ({
    policy_id: d.policyId,
    creator_user_name: d.creatorUserName,
    created_at_timestamp: d.createdAtTimestamp,
    is_default: d.isDefault,
    name: d.name,
    definition: d.definition,
    description: d.description,
    policy_family_id: d.policyFamilyId,
    policy_family_definition_overrides: d.policyFamilyDefinitionOverrides,
    max_clusters_per_user: d.maxClustersPerUser,
    libraries: d.libraries,
  }));

export const marshalPythonPyPiLibrarySchema: z.ZodType = z
  .object({
    package: z.string().optional(),
    repo: z.string().optional(),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const marshalRCranLibrarySchema: z.ZodType = z
  .object({
    package: z.string().optional(),
    repo: z.string().optional(),
  })
  .transform(d => ({
    package: d.package,
    repo: d.repo,
  }));

export const marshalRateLimitConfigSchema: z.ZodType = z
  .object({
    tShirtSize: z.string().optional(),
    tShirtSizeName: z.string().optional(),
  })
  .transform(d => ({
    t_shirt_size: d.tShirtSize,
    t_shirt_size_name: d.tShirtSizeName,
  }));

export const marshalServerlessComputeSchema: z.ZodType = z
  .object({
    serverlessComputeId: z.string().optional(),
    name: z.string().optional(),
    isDefault: z.boolean().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    canUse: z.boolean().optional(),
    canManage: z.boolean().optional(),
  })
  .transform(d => ({
    serverless_compute_id: d.serverlessComputeId,
    name: d.name,
    is_default: d.isDefault,
    create_time: d.createTime,
    can_use: d.canUse,
    can_manage: d.canManage,
  }));

export const marshalUpdateComputePolicyRequestSchema: z.ZodType = z
  .object({
    computePolicy: z.lazy(() => marshalComputePolicySchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    compute_policy: d.computePolicy,
    update_mask: d.updateMask,
  }));

const allowedComputeProductsFieldMaskSchema: FieldMaskSchema = {
  automated: {
    wire: 'automated',
    children: () => automatedConstraintsFieldMaskSchema,
  },
  lakebase: {
    wire: 'lakebase',
    children: () => lakebaseConstraintsFieldMaskSchema,
  },
};

const automatedConstraintsFieldMaskSchema: FieldMaskSchema = {
  perWorkloadMax: {
    wire: 'per_workload_max',
    children: () => rateLimitConfigFieldMaskSchema,
  },
};

const computePolicyFieldMaskSchema: FieldMaskSchema = {
  allowedComputeProducts: {
    wire: 'allowed_compute_products',
    children: () => allowedComputeProductsFieldMaskSchema,
  },
  canManage: {wire: 'can_manage'},
  canUse: {wire: 'can_use'},
  computePolicyId: {wire: 'compute_policy_id'},
  createTime: {wire: 'create_time'},
  displayName: {wire: 'display_name'},
  isDefault: {wire: 'is_default'},
  tags: {wire: 'tags'},
};

export function computePolicyFieldMask(
  ...paths: string[]
): FieldMask<ComputePolicy> {
  return FieldMask.build<ComputePolicy>(paths, computePolicyFieldMaskSchema);
}

const lakebaseConstraintsFieldMaskSchema: FieldMaskSchema = {
  maxCapacityUnitsPerInstance: {wire: 'max_capacity_units_per_instance'},
  maxIdleMinutesBeforeScaleToZero: {
    wire: 'max_idle_minutes_before_scale_to_zero',
  },
};

const rateLimitConfigFieldMaskSchema: FieldMaskSchema = {
  tShirtSize: {wire: 't_shirt_size'},
  tShirtSizeName: {wire: 't_shirt_size_name'},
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

/** Converts AllowedComputeProducts messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AllowedComputeProducts = {
  /** Returns the JSON of the message. */
  toJson: (message: AllowedComputeProducts): string =>
    jsonBigint.stringify(marshalAllowedComputeProductsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AllowedComputeProducts =>
    unmarshalAllowedComputeProductsSchema.parse(parseJson(json)),
};

/** Converts AutomatedConstraints messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AutomatedConstraints = {
  /** Returns the JSON of the message. */
  toJson: (message: AutomatedConstraints): string =>
    jsonBigint.stringify(marshalAutomatedConstraintsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AutomatedConstraints =>
    unmarshalAutomatedConstraintsSchema.parse(parseJson(json)),
};

/** Converts ComputePolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ComputePolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: ComputePolicy): string =>
    jsonBigint.stringify(marshalComputePolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ComputePolicy =>
    unmarshalComputePolicySchema.parse(parseJson(json)),
};

/** Converts CreateComputePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateComputePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateComputePolicyRequest): string =>
    jsonBigint.stringify(
      marshalCreateComputePolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateComputePolicyRequest =>
    unmarshalCreateComputePolicyRequestSchema.parse(parseJson(json)),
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

/** Converts CreatePolicyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePolicyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePolicyResponse): string =>
    jsonBigint.stringify(marshalCreatePolicyResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePolicyResponse =>
    unmarshalCreatePolicyResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteComputePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteComputePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteComputePolicyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteComputePolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteComputePolicyRequest =>
    unmarshalDeleteComputePolicyRequestSchema.parse(parseJson(json)),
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

/** Converts EditPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: EditPolicyRequest): string =>
    jsonBigint.stringify(marshalEditPolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditPolicyRequest =>
    unmarshalEditPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts EditPolicyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditPolicyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EditPolicyResponse): string =>
    jsonBigint.stringify(marshalEditPolicyResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditPolicyResponse =>
    unmarshalEditPolicyResponseSchema.parse(parseJson(json)),
};

/** Converts GetComputePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetComputePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetComputePolicyRequest): string =>
    jsonBigint.stringify(marshalGetComputePolicyRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetComputePolicyRequest =>
    unmarshalGetComputePolicyRequestSchema.parse(parseJson(json)),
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

/** Converts LakebaseConstraints messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const LakebaseConstraints = {
  /** Returns the JSON of the message. */
  toJson: (message: LakebaseConstraints): string =>
    jsonBigint.stringify(marshalLakebaseConstraintsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): LakebaseConstraints =>
    unmarshalLakebaseConstraintsSchema.parse(parseJson(json)),
};

/** Converts Library messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Library = {
  /** Returns the JSON of the message. */
  toJson: (message: Library): string =>
    jsonBigint.stringify(marshalLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Library =>
    unmarshalLibrarySchema.parse(parseJson(json)),
};

/** Converts ListComputePoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListComputePoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListComputePoliciesRequest): string =>
    jsonBigint.stringify(
      marshalListComputePoliciesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListComputePoliciesRequest =>
    unmarshalListComputePoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListComputePoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListComputePoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListComputePoliciesResponse): string =>
    jsonBigint.stringify(
      marshalListComputePoliciesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListComputePoliciesResponse =>
    unmarshalListComputePoliciesResponseSchema.parse(parseJson(json)),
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

/** Converts ListServerlessComputesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServerlessComputesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServerlessComputesRequest): string =>
    jsonBigint.stringify(
      marshalListServerlessComputesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServerlessComputesRequest =>
    unmarshalListServerlessComputesRequestSchema.parse(parseJson(json)),
};

/** Converts ListServerlessComputesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServerlessComputesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServerlessComputesResponse): string =>
    jsonBigint.stringify(
      marshalListServerlessComputesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServerlessComputesResponse =>
    unmarshalListServerlessComputesResponseSchema.parse(parseJson(json)),
};

/** Converts MavenLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MavenLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: MavenLibrary): string =>
    jsonBigint.stringify(marshalMavenLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): MavenLibrary =>
    unmarshalMavenLibrarySchema.parse(parseJson(json)),
};

/** Converts Policy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Policy = {
  /** Returns the JSON of the message. */
  toJson: (message: Policy): string =>
    jsonBigint.stringify(marshalPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Policy =>
    unmarshalPolicySchema.parse(parseJson(json)),
};

/** Converts PythonPyPiLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PythonPyPiLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: PythonPyPiLibrary): string =>
    jsonBigint.stringify(marshalPythonPyPiLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PythonPyPiLibrary =>
    unmarshalPythonPyPiLibrarySchema.parse(parseJson(json)),
};

/** Converts RCranLibrary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RCranLibrary = {
  /** Returns the JSON of the message. */
  toJson: (message: RCranLibrary): string =>
    jsonBigint.stringify(marshalRCranLibrarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RCranLibrary =>
    unmarshalRCranLibrarySchema.parse(parseJson(json)),
};

/** Converts RateLimitConfig messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RateLimitConfig = {
  /** Returns the JSON of the message. */
  toJson: (message: RateLimitConfig): string =>
    jsonBigint.stringify(marshalRateLimitConfigSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RateLimitConfig =>
    unmarshalRateLimitConfigSchema.parse(parseJson(json)),
};

/** Converts ServerlessCompute messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServerlessCompute = {
  /** Returns the JSON of the message. */
  toJson: (message: ServerlessCompute): string =>
    jsonBigint.stringify(marshalServerlessComputeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServerlessCompute =>
    unmarshalServerlessComputeSchema.parse(parseJson(json)),
};

/** Converts UpdateComputePolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateComputePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateComputePolicyRequest): string =>
    jsonBigint.stringify(
      marshalUpdateComputePolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateComputePolicyRequest =>
    unmarshalUpdateComputePolicyRequestSchema.parse(parseJson(json)),
};
