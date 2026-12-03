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
 * Availability type used for all subsequent nodes past the `first_on_demand` ones.
 *
 * Note: If `first_on_demand` is zero, this availability type will be used for the entire cluster.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AwsAvailability = {
  /** Use spot instances. */
  SPOT: 'SPOT',
  /** Use on-demand instances. */
  ON_DEMAND: 'ON_DEMAND',
  /**
   * Preferably use spot instances, but fall back to on-demand instances if spot instances cannot
   * be acquired (e.g., if AWS spot prices are too high).
   */
  SPOT_WITH_FALLBACK: 'SPOT_WITH_FALLBACK',
} as const;
export type AwsAvailability =
  | (typeof AwsAvailability)[keyof typeof AwsAvailability]
  | (string & {});

/**
 * Availability type used for all subsequent nodes past the `first_on_demand` ones.
 * Note: If `first_on_demand` is zero, this availability type will be used for the entire cluster.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AzureAvailability = {
  /** Use spot instances. */
  SPOT_AZURE: 'SPOT_AZURE',
  /** Use on-demand instances. */
  ON_DEMAND_AZURE: 'ON_DEMAND_AZURE',
  /**
   * Preferably use spot instances, but fall back to on-demand instances if spot instances cannot
   * be acquired (e.g., if Azure is out of Quota).
   */
  SPOT_WITH_FALLBACK_AZURE: 'SPOT_WITH_FALLBACK_AZURE',
} as const;
export type AzureAvailability =
  | (typeof AzureAvailability)[keyof typeof AzureAvailability]
  | (string & {});

/**
 * All Azure Disk types that <Databricks> supports.
 * See https://docs.microsoft.com/en-us/azure/storage/storage-about-disks-and-vhds-linux#types-of-disks
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const AzureDiskVolumeType = {
  /** Premium storage tier, backed by SSDs. */
  PREMIUM_LRS: 'PREMIUM_LRS',
  /** Standard storage tier, backed by HDDs. */
  STANDARD_LRS: 'STANDARD_LRS',
} as const;
export type AzureDiskVolumeType =
  | (typeof AzureDiskVolumeType)[keyof typeof AzureDiskVolumeType]
  | (string & {});

/**
 * All EBS volume types that <Databricks> supports.
 * See https://aws.amazon.com/ebs/details/ for details.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const EbsVolumeType = {
  /** Provision extra storage using AWS gp2 EBS volumes. */
  GENERAL_PURPOSE_SSD: 'GENERAL_PURPOSE_SSD',
  /** Provision extra storage using AWS st1 volumes. */
  THROUGHPUT_OPTIMIZED_HDD: 'THROUGHPUT_OPTIMIZED_HDD',
} as const;
export type EbsVolumeType =
  | (typeof EbsVolumeType)[keyof typeof EbsVolumeType]
  | (string & {});

/**
 * This field determines whether the instance pool will contain preemptible
 * VMs, on-demand VMs, or preemptible VMs with a fallback to on-demand VMs if the former is unavailable.
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const GcpAvailability = {
  PREEMPTIBLE_GCP: 'PREEMPTIBLE_GCP',
  ON_DEMAND_GCP: 'ON_DEMAND_GCP',
  PREEMPTIBLE_WITH_FALLBACK_GCP: 'PREEMPTIBLE_WITH_FALLBACK_GCP',
} as const;
export type GcpAvailability =
  | (typeof GcpAvailability)[keyof typeof GcpAvailability]
  | (string & {});

/**
 * The state of an instance pool. The current allowable state transitions are as follows:
 *
 * - `ACTIVE` -> `STOPPED`
 * - `ACTIVE` -> `DELETED`
 * - `STOPPED` -> `ACTIVE`
 * - `STOPPED` -> `DELETED`
 */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const InstancePoolState = {
  /** Indicates an instance pool is active for use. */
  ACTIVE: 'ACTIVE',
  /**
   * Indicates an instance pool has been stopped so no more clusters should be able to get instances
   * from the pool.
   */
  STOPPED: 'STOPPED',
  /** Indicates the instance pool has been deleted and should no longer exist. */
  DELETED: 'DELETED',
} as const;
export type InstancePoolState =
  | (typeof InstancePoolState)[keyof typeof InstancePoolState]
  | (string & {});

export interface CreateInstancePoolRequest {
  /**
   * Pool name requested by the user. Pool name must be unique. Length must be between 1 and 100
   * characters.
   */
  instancePoolName?: string | undefined;
  /**
   * Minimum number of idle instances to keep in the instance pool. These instances do not
   * terminate regardless of `idle_instance_autotermination_minutes`, and the pool provisions
   * replacements when clusters consume them. Defaults to 0.
   */
  minIdleInstances?: number | undefined;
  /**
   * Maximum number of outstanding instances to keep in the pool, including both instances used by
   * clusters and idle instances. Clusters that require further instance provisioning will fail during
   * upsize requests. If unset, the pool size is not capped.
   */
  maxCapacity?: number | undefined;
  /**
   * Attributes related to instance pools running on Amazon Web Services.
   * If not specified at pool creation, a set of default values will be used.
   */
  awsAttributes?: InstancePoolAwsAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in clusters that use this pool. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the [clusters/listNodeTypes](https://docs.databricks.com/api/workspace/clusters/listnodetypes) API call.
   * The node type cannot be changed after the pool is created.
   */
  nodeTypeId?: string | undefined;
  /**
   * Additional tags for pool resources. <Databricks> will tag all pool resources (e.g., AWS
   * instances and EBS volumes) with these tags in addition to `default_tags`, and clusters backed
   * by the pool inherit them. When editing a pool, omitting this field or passing an empty map
   * keeps the existing tags, and a non-empty map replaces them. Notes:
   *
   * - Currently, <Databricks> allows at most 45 custom tags
   */
  customTags?: Record<string, string> | undefined;
  /**
   * Automatically terminates the extra instances in the pool cache after they are inactive for this
   * time in minutes if min_idle_instances requirement is already met. If not set, the extra pool
   * instances will be automatically terminated after a default timeout. If specified, the
   * threshold must be between 0 and 10000 minutes.
   * Users can also set this value to 0 to instantly remove idle instances from the cache if
   * min cache size could still hold.
   */
  idleInstanceAutoterminationMinutes?: number | undefined;
  /**
   * Autoscaling Local Storage: when enabled, the instances in this pool will dynamically acquire
   * additional disk space when their Spark workers are running low on disk space. In AWS, this
   * feature requires specific AWS permissions to function correctly; see
   * https://docs.databricks.com/aws/en/compute/pools#autoscaling-local-storage for details.
   * This setting cannot be changed after the pool is created.
   */
  enableElasticDisk?: boolean | undefined;
  /**
   * Defines the specification of the disks that will be attached to all spark containers.
   * The disk specification cannot be changed after the pool is created.
   */
  diskSpec?: DiskSpec | undefined;
  /**
   * A list containing at most one custom Docker image to preload on the pool's idle instances.
   * Clusters that use Databricks Container Services with the preloaded image start faster.
   * The list cannot be changed after the pool is created.
   */
  preloadedDockerImages?: DockerImage[] | undefined;
  /**
   * A list containing at most one preloaded Spark image version for the pool. Pool-backed clusters started
   * with the preloaded Spark version will start faster. A list of available Spark versions
   * can be retrieved by using the [clusters/sparkVersions](https://docs.databricks.com/api/workspace/clusters/sparkversions) API call.
   * The list cannot be changed after the pool is created.
   */
  preloadedSparkVersions?: string[] | undefined;
  /**
   * Attributes related to instance pools running on Azure.
   * If not specified at pool creation, a set of default values will be used.
   */
  azureAttributes?: InstancePoolAzureAttributes | undefined;
  /**
   * Attributes related to instance pools running on Google Cloud Platform.
   * If not specified at pool creation, a set of default values will be used.
   */
  gcpAttributes?: InstancePoolGcpAttributes | undefined;
  /** Flexible node type configuration for the pool. */
  nodeTypeFlexibility?: NodeTypeFlexibility | undefined;
  /** If set, what the configurable throughput (in Mb/s) for the remote disk is. Currently only supported for GCP HYPERDISK_BALANCED types. */
  remoteDiskThroughput?: number | undefined;
  /** If set, what the total initial volume size (in GB) of the remote disks should be. Currently only supported for GCP HYPERDISK_BALANCED types. */
  totalInitialRemoteDiskSize?: number | undefined;
}

export interface CreateInstancePoolResponse {
  /** The ID of the created instance pool. */
  instancePoolId?: string | undefined;
}

export interface DeleteInstancePoolRequest {
  /** The instance pool to be terminated. */
  instancePoolId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteInstancePoolResponse {}

/**
 * Describes the disks that are launched for each instance in the spark cluster.
 * For example, if the cluster has 3 instances, each instance is configured to launch
 * 2 disks, 100 GiB each, then <Databricks> will launch a total of 6 disks,
 * 100 GiB each, for this cluster.
 */
export interface DiskSpec {
  /** The type of disks that will be launched with this cluster. */
  diskType?: DiskType | undefined;
  /**
   * The number of disks launched for each instance:
   * - This feature is only enabled for supported node types.
   * - Users can choose up to the limit of the disks supported by the node type.
   * - For node types with no OS disk, at least one disk must be specified;
   * otherwise, cluster creation will fail.
   *
   * If disks are attached, <Databricks> will configure Spark to use only the disks for
   * scratch storage, because heterogenously sized scratch devices can lead to inefficient disk
   * utilization. If no disks are attached, <Databricks> will configure Spark to use
   * instance store disks.
   *
   * Note: If disks are specified, then the Spark configuration
   * `spark.local.dir` will be overridden.
   *
   * Disks will be mounted at:
   * - For AWS: `/ebs0`, `/ebs1`, and etc.
   * - For Azure: `/remote_volume0`, `/remote_volume1`, and etc.
   */
  diskCount?: number | undefined;
  /**
   * The size of each disk (in GiB) launched for each instance.
   * Values must fall into the supported range for a particular instance type.
   *
   * For AWS:
   * - General Purpose SSD: 100 - 4096 GiB
   * - Throughput Optimized HDD: 500 - 4096 GiB
   *
   * For Azure:
   * - Premium LRS (SSD): 1 - 1023 GiB
   * - Standard LRS (HDD): 1- 1023 GiB
   */
  diskSize?: number | undefined;
  diskIops?: number | undefined;
  diskThroughput?: number | undefined;
}

/** Describes the disk type. */
export interface DiskType {
  remoteVolumeType?:
    | {$case: 'ebsVolumeType'; ebsVolumeType: EbsVolumeType}
    | {$case: 'azureDiskVolumeType'; azureDiskVolumeType: AzureDiskVolumeType}
    | undefined;
}

export interface DockerBasicAuth {
  /** User name for authenticating to the Docker registry that hosts the image. */
  username?: string | undefined;
  /** Password for authenticating to the Docker registry that hosts the image. */
  password?: string | undefined;
}

export interface DockerImage {
  /** URL of the docker image. */
  url?: string | undefined;
  credsOneof?:
    | {
        $case: 'basicAuth';
        /** Basic auth with username and password */
        basicAuth: DockerBasicAuth;
      }
    | undefined;
}

export interface EditInstancePoolRequest {
  /** Identifier of the instance pool to edit. */
  instancePoolId?: string | undefined;
  /**
   * Pool name requested by the user. Pool name must be unique. Length must be between 1 and 100
   * characters.
   */
  instancePoolName?: string | undefined;
  /**
   * Minimum number of idle instances to keep in the instance pool. These instances do not
   * terminate regardless of `idle_instance_autotermination_minutes`, and the pool provisions
   * replacements when clusters consume them. Defaults to 0.
   */
  minIdleInstances?: number | undefined;
  /**
   * Maximum number of outstanding instances to keep in the pool, including both instances used by
   * clusters and idle instances. Clusters that require further instance provisioning will fail during
   * upsize requests. If unset, the pool size is not capped.
   */
  maxCapacity?: number | undefined;
  /**
   * Attributes related to instance pools running on Amazon Web Services.
   * If not specified at pool creation, a set of default values will be used.
   */
  awsAttributes?: InstancePoolAwsAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in clusters that use this pool. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the [clusters/listNodeTypes](https://docs.databricks.com/api/workspace/clusters/listnodetypes) API call.
   * The node type cannot be changed after the pool is created.
   */
  nodeTypeId?: string | undefined;
  /**
   * Additional tags for pool resources. <Databricks> will tag all pool resources (e.g., AWS
   * instances and EBS volumes) with these tags in addition to `default_tags`, and clusters backed
   * by the pool inherit them. When editing a pool, omitting this field or passing an empty map
   * keeps the existing tags, and a non-empty map replaces them. Notes:
   *
   * - Currently, <Databricks> allows at most 45 custom tags
   */
  customTags?: Record<string, string> | undefined;
  /**
   * Automatically terminates the extra instances in the pool cache after they are inactive for this
   * time in minutes if min_idle_instances requirement is already met. If not set, the extra pool
   * instances will be automatically terminated after a default timeout. If specified, the
   * threshold must be between 0 and 10000 minutes.
   * Users can also set this value to 0 to instantly remove idle instances from the cache if
   * min cache size could still hold.
   */
  idleInstanceAutoterminationMinutes?: number | undefined;
  /**
   * Autoscaling Local Storage: when enabled, the instances in this pool will dynamically acquire
   * additional disk space when their Spark workers are running low on disk space. In AWS, this
   * feature requires specific AWS permissions to function correctly; see
   * https://docs.databricks.com/aws/en/compute/pools#autoscaling-local-storage for details.
   * This setting cannot be changed after the pool is created.
   */
  enableElasticDisk?: boolean | undefined;
  /**
   * Defines the specification of the disks that will be attached to all spark containers.
   * The disk specification cannot be changed after the pool is created.
   */
  diskSpec?: DiskSpec | undefined;
  /**
   * A list containing at most one custom Docker image to preload on the pool's idle instances.
   * Clusters that use Databricks Container Services with the preloaded image start faster.
   * The list cannot be changed after the pool is created.
   */
  preloadedDockerImages?: DockerImage[] | undefined;
  /**
   * A list containing at most one preloaded Spark image version for the pool. Pool-backed clusters started
   * with the preloaded Spark version will start faster. A list of available Spark versions
   * can be retrieved by using the [clusters/sparkVersions](https://docs.databricks.com/api/workspace/clusters/sparkversions) API call.
   * The list cannot be changed after the pool is created.
   */
  preloadedSparkVersions?: string[] | undefined;
  /**
   * Attributes related to instance pools running on Azure.
   * If not specified at pool creation, a set of default values will be used.
   */
  azureAttributes?: InstancePoolAzureAttributes | undefined;
  /**
   * Attributes related to instance pools running on Google Cloud Platform.
   * If not specified at pool creation, a set of default values will be used.
   */
  gcpAttributes?: InstancePoolGcpAttributes | undefined;
  /** Flexible node type configuration for the pool. */
  nodeTypeFlexibility?: NodeTypeFlexibility | undefined;
  /** If set, what the configurable throughput (in Mb/s) for the remote disk is. Currently only supported for GCP HYPERDISK_BALANCED types. */
  remoteDiskThroughput?: number | undefined;
  /** If set, what the total initial volume size (in GB) of the remote disks should be. Currently only supported for GCP HYPERDISK_BALANCED types. */
  totalInitialRemoteDiskSize?: number | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface EditInstancePoolResponse {}

export interface GetInstancePoolRequest {
  /** The canonical unique identifier for the instance pool. */
  instancePoolId?: string | undefined;
}

export interface GetInstancePoolResponse {
  /** Usage statistics about the instance pool. */
  stats?: InstancePoolStats | undefined;
  /** Status of failed pending instances in the pool. */
  status?: InstancePoolStatus | undefined;
  /** Canonical unique identifier for the pool. */
  instancePoolId?: string | undefined;
  /**
   * Tags that <Databricks> adds to every pool resource in addition to any `custom_tags`:
   *
   * - Vendor: Databricks
   *
   * - DatabricksInstancePoolCreatorId: <user_id_of_creator>
   *
   * - DatabricksInstancePoolId: <id_of_pool>
   */
  defaultTags?: Record<string, string> | undefined;
  /** Current state of the instance pool. */
  state?: InstancePoolState | undefined;
  /**
   * Pool name requested by the user. Pool name must be unique. Length must be between 1 and 100
   * characters.
   */
  instancePoolName?: string | undefined;
  /**
   * Minimum number of idle instances to keep in the instance pool. These instances do not
   * terminate regardless of `idle_instance_autotermination_minutes`, and the pool provisions
   * replacements when clusters consume them. Defaults to 0.
   */
  minIdleInstances?: number | undefined;
  /**
   * Maximum number of outstanding instances to keep in the pool, including both instances used by
   * clusters and idle instances. Clusters that require further instance provisioning will fail during
   * upsize requests. If unset, the pool size is not capped.
   */
  maxCapacity?: number | undefined;
  /**
   * Attributes related to instance pools running on Amazon Web Services.
   * If not specified at pool creation, a set of default values will be used.
   */
  awsAttributes?: InstancePoolAwsAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in clusters that use this pool. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the [clusters/listNodeTypes](https://docs.databricks.com/api/workspace/clusters/listnodetypes) API call.
   * The node type cannot be changed after the pool is created.
   */
  nodeTypeId?: string | undefined;
  /**
   * Additional tags for pool resources. <Databricks> will tag all pool resources (e.g., AWS
   * instances and EBS volumes) with these tags in addition to `default_tags`, and clusters backed
   * by the pool inherit them. When editing a pool, omitting this field or passing an empty map
   * keeps the existing tags, and a non-empty map replaces them. Notes:
   *
   * - Currently, <Databricks> allows at most 45 custom tags
   */
  customTags?: Record<string, string> | undefined;
  /**
   * Automatically terminates the extra instances in the pool cache after they are inactive for this
   * time in minutes if min_idle_instances requirement is already met. If not set, the extra pool
   * instances will be automatically terminated after a default timeout. If specified, the
   * threshold must be between 0 and 10000 minutes.
   * Users can also set this value to 0 to instantly remove idle instances from the cache if
   * min cache size could still hold.
   */
  idleInstanceAutoterminationMinutes?: number | undefined;
  /**
   * Autoscaling Local Storage: when enabled, the instances in this pool will dynamically acquire
   * additional disk space when their Spark workers are running low on disk space. In AWS, this
   * feature requires specific AWS permissions to function correctly; see
   * https://docs.databricks.com/aws/en/compute/pools#autoscaling-local-storage for details.
   * This setting cannot be changed after the pool is created.
   */
  enableElasticDisk?: boolean | undefined;
  /**
   * Defines the specification of the disks that will be attached to all spark containers.
   * The disk specification cannot be changed after the pool is created.
   */
  diskSpec?: DiskSpec | undefined;
  /**
   * A list containing at most one custom Docker image to preload on the pool's idle instances.
   * Clusters that use Databricks Container Services with the preloaded image start faster.
   * The list cannot be changed after the pool is created.
   */
  preloadedDockerImages?: DockerImage[] | undefined;
  /**
   * A list containing at most one preloaded Spark image version for the pool. Pool-backed clusters started
   * with the preloaded Spark version will start faster. A list of available Spark versions
   * can be retrieved by using the [clusters/sparkVersions](https://docs.databricks.com/api/workspace/clusters/sparkversions) API call.
   * The list cannot be changed after the pool is created.
   */
  preloadedSparkVersions?: string[] | undefined;
  /**
   * Attributes related to instance pools running on Azure.
   * If not specified at pool creation, a set of default values will be used.
   */
  azureAttributes?: InstancePoolAzureAttributes | undefined;
  /**
   * Attributes related to instance pools running on Google Cloud Platform.
   * If not specified at pool creation, a set of default values will be used.
   */
  gcpAttributes?: InstancePoolGcpAttributes | undefined;
  /** Flexible node type configuration for the pool. */
  nodeTypeFlexibility?: NodeTypeFlexibility | undefined;
  /** If set, what the configurable throughput (in Mb/s) for the remote disk is. Currently only supported for GCP HYPERDISK_BALANCED types. */
  remoteDiskThroughput?: number | undefined;
  /** If set, what the total initial volume size (in GB) of the remote disks should be. Currently only supported for GCP HYPERDISK_BALANCED types. */
  totalInitialRemoteDiskSize?: number | undefined;
}

export interface InstancePoolAndStats {
  /** Usage statistics about the instance pool. */
  stats?: InstancePoolStats | undefined;
  /** Status of failed pending instances in the pool. */
  status?: InstancePoolStatus | undefined;
  /** Canonical unique identifier for the pool. */
  instancePoolId?: string | undefined;
  /**
   * Tags that <Databricks> adds to every pool resource in addition to any `custom_tags`:
   *
   * - Vendor: Databricks
   *
   * - DatabricksInstancePoolCreatorId: <user_id_of_creator>
   *
   * - DatabricksInstancePoolId: <id_of_pool>
   */
  defaultTags?: Record<string, string> | undefined;
  /** Current state of the instance pool. */
  state?: InstancePoolState | undefined;
  /**
   * Pool name requested by the user. Pool name must be unique. Length must be between 1 and 100
   * characters.
   */
  instancePoolName?: string | undefined;
  /**
   * Minimum number of idle instances to keep in the instance pool. These instances do not
   * terminate regardless of `idle_instance_autotermination_minutes`, and the pool provisions
   * replacements when clusters consume them. Defaults to 0.
   */
  minIdleInstances?: number | undefined;
  /**
   * Maximum number of outstanding instances to keep in the pool, including both instances used by
   * clusters and idle instances. Clusters that require further instance provisioning will fail during
   * upsize requests. If unset, the pool size is not capped.
   */
  maxCapacity?: number | undefined;
  /**
   * Attributes related to instance pools running on Amazon Web Services.
   * If not specified at pool creation, a set of default values will be used.
   */
  awsAttributes?: InstancePoolAwsAttributes | undefined;
  /**
   * This field encodes, through a single value, the resources available to each of
   * the Spark nodes in clusters that use this pool. For example, the Spark nodes can be provisioned
   * and optimized for memory or compute intensive workloads. A list of available node
   * types can be retrieved by using the [clusters/listNodeTypes](https://docs.databricks.com/api/workspace/clusters/listnodetypes) API call.
   * The node type cannot be changed after the pool is created.
   */
  nodeTypeId?: string | undefined;
  /**
   * Additional tags for pool resources. <Databricks> will tag all pool resources (e.g., AWS
   * instances and EBS volumes) with these tags in addition to `default_tags`, and clusters backed
   * by the pool inherit them. When editing a pool, omitting this field or passing an empty map
   * keeps the existing tags, and a non-empty map replaces them. Notes:
   *
   * - Currently, <Databricks> allows at most 45 custom tags
   */
  customTags?: Record<string, string> | undefined;
  /**
   * Automatically terminates the extra instances in the pool cache after they are inactive for this
   * time in minutes if min_idle_instances requirement is already met. If not set, the extra pool
   * instances will be automatically terminated after a default timeout. If specified, the
   * threshold must be between 0 and 10000 minutes.
   * Users can also set this value to 0 to instantly remove idle instances from the cache if
   * min cache size could still hold.
   */
  idleInstanceAutoterminationMinutes?: number | undefined;
  /**
   * Autoscaling Local Storage: when enabled, the instances in this pool will dynamically acquire
   * additional disk space when their Spark workers are running low on disk space. In AWS, this
   * feature requires specific AWS permissions to function correctly; see
   * https://docs.databricks.com/aws/en/compute/pools#autoscaling-local-storage for details.
   * This setting cannot be changed after the pool is created.
   */
  enableElasticDisk?: boolean | undefined;
  /**
   * Defines the specification of the disks that will be attached to all spark containers.
   * The disk specification cannot be changed after the pool is created.
   */
  diskSpec?: DiskSpec | undefined;
  /**
   * A list containing at most one custom Docker image to preload on the pool's idle instances.
   * Clusters that use Databricks Container Services with the preloaded image start faster.
   * The list cannot be changed after the pool is created.
   */
  preloadedDockerImages?: DockerImage[] | undefined;
  /**
   * A list containing at most one preloaded Spark image version for the pool. Pool-backed clusters started
   * with the preloaded Spark version will start faster. A list of available Spark versions
   * can be retrieved by using the [clusters/sparkVersions](https://docs.databricks.com/api/workspace/clusters/sparkversions) API call.
   * The list cannot be changed after the pool is created.
   */
  preloadedSparkVersions?: string[] | undefined;
  /**
   * Attributes related to instance pools running on Azure.
   * If not specified at pool creation, a set of default values will be used.
   */
  azureAttributes?: InstancePoolAzureAttributes | undefined;
  /**
   * Attributes related to instance pools running on Google Cloud Platform.
   * If not specified at pool creation, a set of default values will be used.
   */
  gcpAttributes?: InstancePoolGcpAttributes | undefined;
  /** Flexible node type configuration for the pool. */
  nodeTypeFlexibility?: NodeTypeFlexibility | undefined;
  /** If set, what the configurable throughput (in Mb/s) for the remote disk is. Currently only supported for GCP HYPERDISK_BALANCED types. */
  remoteDiskThroughput?: number | undefined;
  /** If set, what the total initial volume size (in GB) of the remote disks should be. Currently only supported for GCP HYPERDISK_BALANCED types. */
  totalInitialRemoteDiskSize?: number | undefined;
}

/** Attributes set during instance pool creation which are related to Amazon Web Services. */
export interface InstancePoolAwsAttributes {
  /**
   * Availability type used for the instances in the pool. Supports on-demand, spot, and
   * spot-with-fallback (the pool acquires spot instances first, and falls back to on-demand
   * instances when spot capacity is unavailable).
   *
   * You can change this value on an existing pool. New clusters use the updated availability, and
   * existing clusters keep the availability they launched with.
   */
  availability?: AwsAvailability | undefined;
  /**
   * Identifier for the availability zone/datacenter in which the cluster resides.
   * This string will be of a form like "us-west-2a". The provided availability
   * zone must be in the same region as the <Databricks> deployment. For example, "us-west-2a"
   * is not a valid zone id if the <Databricks> deployment resides in the "us-east-1" region.
   * This is an optional field at pool creation, and if not specified, a default zone will be used.
   * The list of available zones as well as the default value can be found by using the
   * `List Zones` method.
   *
   * Set this field to "auto" to enable Auto-AZ, in which case <Databricks> selects the availability
   * zone for each cluster independently when the cluster launches, and retries another zone if the
   * cluster can't be fulfilled because of insufficient capacity or quota. All nodes in a cluster
   * land in the same zone, and different clusters backed by the pool can run in different zones.
   *
   * You can change the zone on an existing pool. New clusters use the updated zone, and existing
   * clusters keep the zone they launched with.
   */
  zoneId?: string | undefined;
  /**
   * Calculates the bid price for AWS spot instances, as a percentage of the corresponding instance type's
   * on-demand price.
   * For example, if this field is set to 50, and the cluster needs a new `r3.xlarge` spot
   * instance, then the bid price is half of the price of
   * on-demand `r3.xlarge` instances. Similarly, if this field is set to 200, the bid price is twice
   * the price of on-demand `r3.xlarge` instances. If not specified, the default value is 100.
   * When spot instances are requested for this cluster, only spot instances whose bid price
   * percentage matches this field will be considered.
   * Note that, for safety, we enforce this field to be no more than 10000.
   *
   * You can change this value on an existing pool. New clusters use the updated bid price, and
   * existing clusters keep the bid price they launched with.
   */
  spotBidPricePercent?: number | undefined;
  /**
   * All AWS instances belonging to the instance pool will have this instance profile. If omitted, instances
   * will initially be launched with the workspace's default instance profile. If defined, clusters that use the
   * pool will inherit the instance profile, and must not specify their own instance profile on cluster creation or
   * update. If the pool does not specify an instance profile, clusters using the pool may specify any instance profile.
   * The instance profile must have previously been added to the <Databricks> environment by an account administrator.
   *
   * This feature may only be available to certain customer plans.
   */
  instanceProfileArn?: string | undefined;
}

/** Attributes set during instance pool creation which are related to Azure. */
export interface InstancePoolAzureAttributes {
  /**
   * Availability type used for the instances in the pool. Supports on-demand, spot, and
   * spot-with-fallback (the pool acquires spot instances first, and falls back to on-demand
   * instances when spot capacity is unavailable).
   *
   * You can change this value on an existing pool. New clusters use the updated availability, and
   * existing clusters keep the availability they launched with.
   */
  availability?: AzureAvailability | undefined;
  /**
   * With variable pricing, you have option to set a max price, in US dollars (USD)
   * For example, the value 2 would be a max price of $2.00 USD per hour.
   * If you set the max price to be -1, the VM won't be evicted based on price.
   * The price for the VM will be the current price for spot or the price for a standard VM,
   * which ever is less, as long as there is capacity and quota available.
   *
   * You can change this value on an existing pool. New clusters use the updated max price, and
   * existing clusters keep the max price they launched with.
   */
  spotBidMaxPrice?: number | undefined;
  /**
   * The Azure capacity reservation group resource ID to use for launching VMs in this pool.
   * When specified, VMs will be launched using the provided capacity reservation.
   *
   * NOTE: Omitting this field will clear any existing configured capacity reservation group on the pool.
   *
   * Capacity reservations can only be specified when the workspace uses injected vnet (i.e. customer defined vnet not
   * managed by databricks). Ensure the databricks-login-prod Enterprise Application is granted the following four permissions:
   * 1. Microsoft.Compute/capacityReservationGroups/read
   * 2. Microsoft.Compute/capacityReservationGroups/deploy/action
   * 3. Microsoft.Compute/capacityReservationGroups/capacityReservations/read
   * 4. Microsoft.Compute/capacityReservationGroups/capacityReservations/deploy/action
   *
   * Format: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/capacityReservationGroups/{capacityReservationGroupName}`
   */
  capacityReservationGroup?: string | undefined;
}

/** Attributes set during instance pool creation which are related to GCP. */
export interface InstancePoolGcpAttributes {
  /**
   * Availability type for the instances in the pool. One of:
   *
   * - `ON_DEMAND_GCP`: the pool uses on-demand instances only.
   * - `PREEMPTIBLE_GCP`: the pool uses preemptible instances only.
   * - `PREEMPTIBLE_WITH_FALLBACK_GCP`: the pool acquires preemptible instances first, and falls
   * back to on-demand instances when preemptible capacity is unavailable.
   */
  gcpAvailability?: GcpAvailability | undefined;
  /**
   * If provided, each node in the instance pool will have this number of local SSDs attached.
   * Each local SSD is 375GB in size. Refer to [GCP documentation](https://cloud.google.com/compute/docs/disks/local-ssd#choose_number_local_ssds)
   * for the supported number of local SSDs for each instance type.
   */
  localSsdCount?: number | undefined;
  /**
   * Identifier for the availability zone/datacenter in which the cluster resides.
   * This string will be of a form like "us-west1-a". The provided availability
   * zone must be in the same region as the <Databricks> workspace. For example, "us-west1-a"
   * is not a valid zone id if the <Databricks> workspace resides in the "us-east1" region.
   * This is an optional field at instance pool creation, and if not specified, a default zone will be used.
   *
   * This field can be one of the following:
   * - "HA" => High availability, spread nodes across availability zones for a <Databricks> deployment region
   * - "auto" => Auto-AZ. <Databricks> selects the availability zone for each cluster independently when the cluster launches, and retries another zone if the cluster can't be fulfilled because of insufficient capacity or quota. All nodes in a cluster land in the same zone, and different clusters backed by the pool can run in different zones.
   * - A GCP availability zone => Pick One of the available zones for (machine type + region) from https://cloud.google.com/compute/docs/regions-zones (e.g. "us-west1-a").
   *
   * If empty, <Databricks> picks an availability zone to schedule the cluster on.
   *
   * You can change the zone on an existing pool. New clusters use the updated zone, and existing
   * clusters keep the zone they launched with.
   */
  zoneId?: string | undefined;
}

export interface InstancePoolStats {
  /** Number of active instances in the pool that are part of a cluster. */
  usedCount?: number | undefined;
  /** Number of active instances in the pool that are NOT part of a cluster. */
  idleCount?: number | undefined;
  /** Number of pending instances in the pool that are part of a cluster. */
  pendingUsedCount?: number | undefined;
  /** Number of pending instances in the pool that are NOT part of a cluster. */
  pendingIdleCount?: number | undefined;
}

export interface InstancePoolStatus {
  /**
   * List of errors for pending instances that failed to launch, most recent first. The list holds
   * at most `min_idle_instances` entries, and never more than 20, and is emptied once the pool has
   * at least `min_idle_instances` available instances and no pending ones.
   */
  pendingInstanceErrors?: PendingInstanceError[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListInstancePoolsRequest {}

export interface ListInstancePoolsResponse {
  /** Instance pools in the workspace, each with its usage statistics and status. */
  instancePools?: InstancePoolAndStats[] | undefined;
}

/** Configuration for flexible node types, allowing fallback to alternate node types during cluster launch and upscale. */
export interface NodeTypeFlexibility {
  /** A list of node type IDs to use as fallbacks when the primary node type is unavailable. */
  alternateNodeTypeIds?: string[] | undefined;
  /**
   * The AWS Context ID for EC2 Fleet.
   * When set (non-empty), the value is passed to AWS CreateFleet API to create the EC2 Fleet.
   */
  awsContextId?: string | undefined;
}

/** Error for an instance that failed to launch while the pool was provisioning it. */
export interface PendingInstanceError {
  /** Identifier of the pending instance that failed to launch. */
  instanceId?: string | undefined;
  /**
   * Error message describing why the instance failed to launch. The message may be omitted,
   * because not all pool status reads include it.
   */
  message?: string | undefined;
}

export const unmarshalCreateInstancePoolRequestSchema: z.ZodType<CreateInstancePoolRequest> =
  z
    .object({
      instance_pool_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_idle_instances: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      max_capacity: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      aws_attributes: z
        .lazy(() => unmarshalInstancePoolAwsAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      idle_instance_autotermination_minutes: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enable_elastic_disk: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      disk_spec: z
        .lazy(() => unmarshalDiskSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_docker_images: z
        .array(z.lazy(() => unmarshalDockerImageSchema))
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_spark_versions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      azure_attributes: z
        .lazy(() => unmarshalInstancePoolAzureAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_attributes: z
        .lazy(() => unmarshalInstancePoolGcpAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      remote_disk_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      total_initial_remote_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePoolName: d.instance_pool_name,
      minIdleInstances: d.min_idle_instances,
      maxCapacity: d.max_capacity,
      awsAttributes: d.aws_attributes,
      nodeTypeId: d.node_type_id,
      customTags: d.custom_tags,
      idleInstanceAutoterminationMinutes:
        d.idle_instance_autotermination_minutes,
      enableElasticDisk: d.enable_elastic_disk,
      diskSpec: d.disk_spec,
      preloadedDockerImages: d.preloaded_docker_images,
      preloadedSparkVersions: d.preloaded_spark_versions,
      azureAttributes: d.azure_attributes,
      gcpAttributes: d.gcp_attributes,
      nodeTypeFlexibility: d.node_type_flexibility,
      remoteDiskThroughput: d.remote_disk_throughput,
      totalInitialRemoteDiskSize: d.total_initial_remote_disk_size,
    }));

export const unmarshalCreateInstancePoolResponseSchema: z.ZodType<CreateInstancePoolResponse> =
  z
    .object({
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePoolId: d.instance_pool_id,
    }));

export const unmarshalDeleteInstancePoolRequestSchema: z.ZodType<DeleteInstancePoolRequest> =
  z
    .object({
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePoolId: d.instance_pool_id,
    }));

export const unmarshalDeleteInstancePoolResponseSchema: z.ZodType<DeleteInstancePoolResponse> =
  z.object({});

export const unmarshalDiskSpecSchema: z.ZodType<DiskSpec> = z
  .object({
    disk_type: z
      .lazy(() => unmarshalDiskTypeSchema)
      .nullish()
      .transform(v => v ?? undefined),
    disk_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    disk_size: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    disk_iops: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    disk_throughput: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    diskType: d.disk_type,
    diskCount: d.disk_count,
    diskSize: d.disk_size,
    diskIops: d.disk_iops,
    diskThroughput: d.disk_throughput,
  }));

export const unmarshalDiskTypeSchema: z.ZodType<DiskType> = z
  .object({
    ebs_volume_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    azure_disk_volume_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.ebs_volume_type, d.azure_disk_volume_type].filter(v => v !== undefined)
        .length <= 1,
    {message: 'DiskType.RemoteVolumeType: multiple oneof members set'}
  )
  .transform(d => ({
    remoteVolumeType:
      d.ebs_volume_type !== undefined
        ? {$case: 'ebsVolumeType' as const, ebsVolumeType: d.ebs_volume_type}
        : d.azure_disk_volume_type !== undefined
          ? {
              $case: 'azureDiskVolumeType' as const,
              azureDiskVolumeType: d.azure_disk_volume_type,
            }
          : undefined,
  }));

export const unmarshalDockerBasicAuthSchema: z.ZodType<DockerBasicAuth> = z
  .object({
    username: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    password: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    username: d.username,
    password: d.password,
  }));

export const unmarshalDockerImageSchema: z.ZodType<DockerImage> = z
  .object({
    url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    basic_auth: z
      .lazy(() => unmarshalDockerBasicAuthSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    url: d.url,
    credsOneof:
      d.basic_auth !== undefined
        ? {$case: 'basicAuth' as const, basicAuth: d.basic_auth}
        : undefined,
  }));

export const unmarshalEditInstancePoolRequestSchema: z.ZodType<EditInstancePoolRequest> =
  z
    .object({
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_idle_instances: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      max_capacity: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      aws_attributes: z
        .lazy(() => unmarshalInstancePoolAwsAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      idle_instance_autotermination_minutes: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enable_elastic_disk: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      disk_spec: z
        .lazy(() => unmarshalDiskSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_docker_images: z
        .array(z.lazy(() => unmarshalDockerImageSchema))
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_spark_versions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      azure_attributes: z
        .lazy(() => unmarshalInstancePoolAzureAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_attributes: z
        .lazy(() => unmarshalInstancePoolGcpAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      remote_disk_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      total_initial_remote_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePoolId: d.instance_pool_id,
      instancePoolName: d.instance_pool_name,
      minIdleInstances: d.min_idle_instances,
      maxCapacity: d.max_capacity,
      awsAttributes: d.aws_attributes,
      nodeTypeId: d.node_type_id,
      customTags: d.custom_tags,
      idleInstanceAutoterminationMinutes:
        d.idle_instance_autotermination_minutes,
      enableElasticDisk: d.enable_elastic_disk,
      diskSpec: d.disk_spec,
      preloadedDockerImages: d.preloaded_docker_images,
      preloadedSparkVersions: d.preloaded_spark_versions,
      azureAttributes: d.azure_attributes,
      gcpAttributes: d.gcp_attributes,
      nodeTypeFlexibility: d.node_type_flexibility,
      remoteDiskThroughput: d.remote_disk_throughput,
      totalInitialRemoteDiskSize: d.total_initial_remote_disk_size,
    }));

export const unmarshalEditInstancePoolResponseSchema: z.ZodType<EditInstancePoolResponse> =
  z.object({});

export const unmarshalGetInstancePoolRequestSchema: z.ZodType<GetInstancePoolRequest> =
  z
    .object({
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePoolId: d.instance_pool_id,
    }));

export const unmarshalGetInstancePoolResponseSchema: z.ZodType<GetInstancePoolResponse> =
  z
    .object({
      stats: z
        .lazy(() => unmarshalInstancePoolStatsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .lazy(() => unmarshalInstancePoolStatusSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_idle_instances: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      max_capacity: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      aws_attributes: z
        .lazy(() => unmarshalInstancePoolAwsAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      idle_instance_autotermination_minutes: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enable_elastic_disk: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      disk_spec: z
        .lazy(() => unmarshalDiskSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_docker_images: z
        .array(z.lazy(() => unmarshalDockerImageSchema))
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_spark_versions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      azure_attributes: z
        .lazy(() => unmarshalInstancePoolAzureAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_attributes: z
        .lazy(() => unmarshalInstancePoolGcpAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      remote_disk_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      total_initial_remote_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stats: d.stats,
      status: d.status,
      instancePoolId: d.instance_pool_id,
      defaultTags: d.default_tags,
      state: d.state,
      instancePoolName: d.instance_pool_name,
      minIdleInstances: d.min_idle_instances,
      maxCapacity: d.max_capacity,
      awsAttributes: d.aws_attributes,
      nodeTypeId: d.node_type_id,
      customTags: d.custom_tags,
      idleInstanceAutoterminationMinutes:
        d.idle_instance_autotermination_minutes,
      enableElasticDisk: d.enable_elastic_disk,
      diskSpec: d.disk_spec,
      preloadedDockerImages: d.preloaded_docker_images,
      preloadedSparkVersions: d.preloaded_spark_versions,
      azureAttributes: d.azure_attributes,
      gcpAttributes: d.gcp_attributes,
      nodeTypeFlexibility: d.node_type_flexibility,
      remoteDiskThroughput: d.remote_disk_throughput,
      totalInitialRemoteDiskSize: d.total_initial_remote_disk_size,
    }));

export const unmarshalInstancePoolAndStatsSchema: z.ZodType<InstancePoolAndStats> =
  z
    .object({
      stats: z
        .lazy(() => unmarshalInstancePoolStatsSchema)
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .lazy(() => unmarshalInstancePoolStatusSchema)
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      default_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      state: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      instance_pool_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      min_idle_instances: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      max_capacity: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      aws_attributes: z
        .lazy(() => unmarshalInstancePoolAwsAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      custom_tags: z
        .record(z.string(), z.string())
        .nullish()
        .transform(v => v ?? undefined),
      idle_instance_autotermination_minutes: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      enable_elastic_disk: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      disk_spec: z
        .lazy(() => unmarshalDiskSpecSchema)
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_docker_images: z
        .array(z.lazy(() => unmarshalDockerImageSchema))
        .nullish()
        .transform(v => v ?? undefined),
      preloaded_spark_versions: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      azure_attributes: z
        .lazy(() => unmarshalInstancePoolAzureAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_attributes: z
        .lazy(() => unmarshalInstancePoolGcpAttributesSchema)
        .nullish()
        .transform(v => v ?? undefined),
      node_type_flexibility: z
        .lazy(() => unmarshalNodeTypeFlexibilitySchema)
        .nullish()
        .transform(v => v ?? undefined),
      remote_disk_throughput: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      total_initial_remote_disk_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      stats: d.stats,
      status: d.status,
      instancePoolId: d.instance_pool_id,
      defaultTags: d.default_tags,
      state: d.state,
      instancePoolName: d.instance_pool_name,
      minIdleInstances: d.min_idle_instances,
      maxCapacity: d.max_capacity,
      awsAttributes: d.aws_attributes,
      nodeTypeId: d.node_type_id,
      customTags: d.custom_tags,
      idleInstanceAutoterminationMinutes:
        d.idle_instance_autotermination_minutes,
      enableElasticDisk: d.enable_elastic_disk,
      diskSpec: d.disk_spec,
      preloadedDockerImages: d.preloaded_docker_images,
      preloadedSparkVersions: d.preloaded_spark_versions,
      azureAttributes: d.azure_attributes,
      gcpAttributes: d.gcp_attributes,
      nodeTypeFlexibility: d.node_type_flexibility,
      remoteDiskThroughput: d.remote_disk_throughput,
      totalInitialRemoteDiskSize: d.total_initial_remote_disk_size,
    }));

export const unmarshalInstancePoolAwsAttributesSchema: z.ZodType<InstancePoolAwsAttributes> =
  z
    .object({
      availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      zone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spot_bid_price_percent: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      instance_profile_arn: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      availability: d.availability,
      zoneId: d.zone_id,
      spotBidPricePercent: d.spot_bid_price_percent,
      instanceProfileArn: d.instance_profile_arn,
    }));

export const unmarshalInstancePoolAzureAttributesSchema: z.ZodType<InstancePoolAzureAttributes> =
  z
    .object({
      availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      spot_bid_max_price: z
        .union([z.number(), z.bigint()])
        .transform(v => Number(v))
        .nullish()
        .transform(v => v ?? undefined),
      capacity_reservation_group: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      availability: d.availability,
      spotBidMaxPrice: d.spot_bid_max_price,
      capacityReservationGroup: d.capacity_reservation_group,
    }));

export const unmarshalInstancePoolGcpAttributesSchema: z.ZodType<InstancePoolGcpAttributes> =
  z
    .object({
      gcp_availability: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      local_ssd_count: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      zone_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      gcpAvailability: d.gcp_availability,
      localSsdCount: d.local_ssd_count,
      zoneId: d.zone_id,
    }));

export const unmarshalInstancePoolStatsSchema: z.ZodType<InstancePoolStats> = z
  .object({
    used_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    idle_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    pending_used_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    pending_idle_count: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    usedCount: d.used_count,
    idleCount: d.idle_count,
    pendingUsedCount: d.pending_used_count,
    pendingIdleCount: d.pending_idle_count,
  }));

export const unmarshalInstancePoolStatusSchema: z.ZodType<InstancePoolStatus> =
  z
    .object({
      pending_instance_errors: z
        .array(z.lazy(() => unmarshalPendingInstanceErrorSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pendingInstanceErrors: d.pending_instance_errors,
    }));

export const unmarshalListInstancePoolsRequestSchema: z.ZodType<ListInstancePoolsRequest> =
  z.object({});

export const unmarshalListInstancePoolsResponseSchema: z.ZodType<ListInstancePoolsResponse> =
  z
    .object({
      instance_pools: z
        .array(z.lazy(() => unmarshalInstancePoolAndStatsSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instancePools: d.instance_pools,
    }));

export const unmarshalNodeTypeFlexibilitySchema: z.ZodType<NodeTypeFlexibility> =
  z
    .object({
      alternate_node_type_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      aws_context_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      alternateNodeTypeIds: d.alternate_node_type_ids,
      awsContextId: d.aws_context_id,
    }));

export const unmarshalPendingInstanceErrorSchema: z.ZodType<PendingInstanceError> =
  z
    .object({
      instance_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      instanceId: d.instance_id,
      message: d.message,
    }));

export const marshalCreateInstancePoolRequestSchema: z.ZodType = z
  .object({
    instancePoolName: z.string().optional(),
    minIdleInstances: z.number().int().optional(),
    maxCapacity: z.number().int().optional(),
    awsAttributes: z
      .lazy(() => marshalInstancePoolAwsAttributesSchema)
      .optional(),
    nodeTypeId: z.string().optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    idleInstanceAutoterminationMinutes: z.number().int().optional(),
    enableElasticDisk: z.boolean().optional(),
    diskSpec: z.lazy(() => marshalDiskSpecSchema).optional(),
    preloadedDockerImages: z
      .array(z.lazy(() => marshalDockerImageSchema))
      .optional(),
    preloadedSparkVersions: z.array(z.string()).optional(),
    azureAttributes: z
      .lazy(() => marshalInstancePoolAzureAttributesSchema)
      .optional(),
    gcpAttributes: z
      .lazy(() => marshalInstancePoolGcpAttributesSchema)
      .optional(),
    nodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    remoteDiskThroughput: z.number().int().optional(),
    totalInitialRemoteDiskSize: z.number().int().optional(),
  })
  .transform(d => ({
    instance_pool_name: d.instancePoolName,
    min_idle_instances: d.minIdleInstances,
    max_capacity: d.maxCapacity,
    aws_attributes: d.awsAttributes,
    node_type_id: d.nodeTypeId,
    custom_tags: d.customTags,
    idle_instance_autotermination_minutes: d.idleInstanceAutoterminationMinutes,
    enable_elastic_disk: d.enableElasticDisk,
    disk_spec: d.diskSpec,
    preloaded_docker_images: d.preloadedDockerImages,
    preloaded_spark_versions: d.preloadedSparkVersions,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_flexibility: d.nodeTypeFlexibility,
    remote_disk_throughput: d.remoteDiskThroughput,
    total_initial_remote_disk_size: d.totalInitialRemoteDiskSize,
  }));

export const marshalCreateInstancePoolResponseSchema: z.ZodType = z
  .object({
    instancePoolId: z.string().optional(),
  })
  .transform(d => ({
    instance_pool_id: d.instancePoolId,
  }));

export const marshalDeleteInstancePoolRequestSchema: z.ZodType = z
  .object({
    instancePoolId: z.string().optional(),
  })
  .transform(d => ({
    instance_pool_id: d.instancePoolId,
  }));

export const marshalDeleteInstancePoolResponseSchema: z.ZodType = z.object({});

export const marshalDiskSpecSchema: z.ZodType = z
  .object({
    diskType: z.lazy(() => marshalDiskTypeSchema).optional(),
    diskCount: z.number().int().optional(),
    diskSize: z.number().int().optional(),
    diskIops: z.number().int().optional(),
    diskThroughput: z.number().int().optional(),
  })
  .transform(d => ({
    disk_type: d.diskType,
    disk_count: d.diskCount,
    disk_size: d.diskSize,
    disk_iops: d.diskIops,
    disk_throughput: d.diskThroughput,
  }));

export const marshalDiskTypeSchema: z.ZodType = z
  .object({
    remoteVolumeType: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('ebsVolumeType'),
          ebsVolumeType: z.string(),
        }),
        z.object({
          $case: z.literal('azureDiskVolumeType'),
          azureDiskVolumeType: z.string(),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.remoteVolumeType?.$case === 'ebsVolumeType' && {
      ebs_volume_type: d.remoteVolumeType.ebsVolumeType,
    }),
    ...(d.remoteVolumeType?.$case === 'azureDiskVolumeType' && {
      azure_disk_volume_type: d.remoteVolumeType.azureDiskVolumeType,
    }),
  }));

export const marshalDockerBasicAuthSchema: z.ZodType = z
  .object({
    username: z.string().optional(),
    password: z.string().optional(),
  })
  .transform(d => ({
    username: d.username,
    password: d.password,
  }));

export const marshalDockerImageSchema: z.ZodType = z
  .object({
    url: z.string().optional(),
    credsOneof: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('basicAuth'),
          basicAuth: z.lazy(() => marshalDockerBasicAuthSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    url: d.url,
    ...(d.credsOneof?.$case === 'basicAuth' && {
      basic_auth: d.credsOneof.basicAuth,
    }),
  }));

export const marshalEditInstancePoolRequestSchema: z.ZodType = z
  .object({
    instancePoolId: z.string().optional(),
    instancePoolName: z.string().optional(),
    minIdleInstances: z.number().int().optional(),
    maxCapacity: z.number().int().optional(),
    awsAttributes: z
      .lazy(() => marshalInstancePoolAwsAttributesSchema)
      .optional(),
    nodeTypeId: z.string().optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    idleInstanceAutoterminationMinutes: z.number().int().optional(),
    enableElasticDisk: z.boolean().optional(),
    diskSpec: z.lazy(() => marshalDiskSpecSchema).optional(),
    preloadedDockerImages: z
      .array(z.lazy(() => marshalDockerImageSchema))
      .optional(),
    preloadedSparkVersions: z.array(z.string()).optional(),
    azureAttributes: z
      .lazy(() => marshalInstancePoolAzureAttributesSchema)
      .optional(),
    gcpAttributes: z
      .lazy(() => marshalInstancePoolGcpAttributesSchema)
      .optional(),
    nodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    remoteDiskThroughput: z.number().int().optional(),
    totalInitialRemoteDiskSize: z.number().int().optional(),
  })
  .transform(d => ({
    instance_pool_id: d.instancePoolId,
    instance_pool_name: d.instancePoolName,
    min_idle_instances: d.minIdleInstances,
    max_capacity: d.maxCapacity,
    aws_attributes: d.awsAttributes,
    node_type_id: d.nodeTypeId,
    custom_tags: d.customTags,
    idle_instance_autotermination_minutes: d.idleInstanceAutoterminationMinutes,
    enable_elastic_disk: d.enableElasticDisk,
    disk_spec: d.diskSpec,
    preloaded_docker_images: d.preloadedDockerImages,
    preloaded_spark_versions: d.preloadedSparkVersions,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_flexibility: d.nodeTypeFlexibility,
    remote_disk_throughput: d.remoteDiskThroughput,
    total_initial_remote_disk_size: d.totalInitialRemoteDiskSize,
  }));

export const marshalEditInstancePoolResponseSchema: z.ZodType = z.object({});

export const marshalGetInstancePoolRequestSchema: z.ZodType = z
  .object({
    instancePoolId: z.string().optional(),
  })
  .transform(d => ({
    instance_pool_id: d.instancePoolId,
  }));

export const marshalGetInstancePoolResponseSchema: z.ZodType = z
  .object({
    stats: z.lazy(() => marshalInstancePoolStatsSchema).optional(),
    status: z.lazy(() => marshalInstancePoolStatusSchema).optional(),
    instancePoolId: z.string().optional(),
    defaultTags: z.record(z.string(), z.string()).optional(),
    state: z.string().optional(),
    instancePoolName: z.string().optional(),
    minIdleInstances: z.number().int().optional(),
    maxCapacity: z.number().int().optional(),
    awsAttributes: z
      .lazy(() => marshalInstancePoolAwsAttributesSchema)
      .optional(),
    nodeTypeId: z.string().optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    idleInstanceAutoterminationMinutes: z.number().int().optional(),
    enableElasticDisk: z.boolean().optional(),
    diskSpec: z.lazy(() => marshalDiskSpecSchema).optional(),
    preloadedDockerImages: z
      .array(z.lazy(() => marshalDockerImageSchema))
      .optional(),
    preloadedSparkVersions: z.array(z.string()).optional(),
    azureAttributes: z
      .lazy(() => marshalInstancePoolAzureAttributesSchema)
      .optional(),
    gcpAttributes: z
      .lazy(() => marshalInstancePoolGcpAttributesSchema)
      .optional(),
    nodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    remoteDiskThroughput: z.number().int().optional(),
    totalInitialRemoteDiskSize: z.number().int().optional(),
  })
  .transform(d => ({
    stats: d.stats,
    status: d.status,
    instance_pool_id: d.instancePoolId,
    default_tags: d.defaultTags,
    state: d.state,
    instance_pool_name: d.instancePoolName,
    min_idle_instances: d.minIdleInstances,
    max_capacity: d.maxCapacity,
    aws_attributes: d.awsAttributes,
    node_type_id: d.nodeTypeId,
    custom_tags: d.customTags,
    idle_instance_autotermination_minutes: d.idleInstanceAutoterminationMinutes,
    enable_elastic_disk: d.enableElasticDisk,
    disk_spec: d.diskSpec,
    preloaded_docker_images: d.preloadedDockerImages,
    preloaded_spark_versions: d.preloadedSparkVersions,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_flexibility: d.nodeTypeFlexibility,
    remote_disk_throughput: d.remoteDiskThroughput,
    total_initial_remote_disk_size: d.totalInitialRemoteDiskSize,
  }));

export const marshalInstancePoolAndStatsSchema: z.ZodType = z
  .object({
    stats: z.lazy(() => marshalInstancePoolStatsSchema).optional(),
    status: z.lazy(() => marshalInstancePoolStatusSchema).optional(),
    instancePoolId: z.string().optional(),
    defaultTags: z.record(z.string(), z.string()).optional(),
    state: z.string().optional(),
    instancePoolName: z.string().optional(),
    minIdleInstances: z.number().int().optional(),
    maxCapacity: z.number().int().optional(),
    awsAttributes: z
      .lazy(() => marshalInstancePoolAwsAttributesSchema)
      .optional(),
    nodeTypeId: z.string().optional(),
    customTags: z.record(z.string(), z.string()).optional(),
    idleInstanceAutoterminationMinutes: z.number().int().optional(),
    enableElasticDisk: z.boolean().optional(),
    diskSpec: z.lazy(() => marshalDiskSpecSchema).optional(),
    preloadedDockerImages: z
      .array(z.lazy(() => marshalDockerImageSchema))
      .optional(),
    preloadedSparkVersions: z.array(z.string()).optional(),
    azureAttributes: z
      .lazy(() => marshalInstancePoolAzureAttributesSchema)
      .optional(),
    gcpAttributes: z
      .lazy(() => marshalInstancePoolGcpAttributesSchema)
      .optional(),
    nodeTypeFlexibility: z
      .lazy(() => marshalNodeTypeFlexibilitySchema)
      .optional(),
    remoteDiskThroughput: z.number().int().optional(),
    totalInitialRemoteDiskSize: z.number().int().optional(),
  })
  .transform(d => ({
    stats: d.stats,
    status: d.status,
    instance_pool_id: d.instancePoolId,
    default_tags: d.defaultTags,
    state: d.state,
    instance_pool_name: d.instancePoolName,
    min_idle_instances: d.minIdleInstances,
    max_capacity: d.maxCapacity,
    aws_attributes: d.awsAttributes,
    node_type_id: d.nodeTypeId,
    custom_tags: d.customTags,
    idle_instance_autotermination_minutes: d.idleInstanceAutoterminationMinutes,
    enable_elastic_disk: d.enableElasticDisk,
    disk_spec: d.diskSpec,
    preloaded_docker_images: d.preloadedDockerImages,
    preloaded_spark_versions: d.preloadedSparkVersions,
    azure_attributes: d.azureAttributes,
    gcp_attributes: d.gcpAttributes,
    node_type_flexibility: d.nodeTypeFlexibility,
    remote_disk_throughput: d.remoteDiskThroughput,
    total_initial_remote_disk_size: d.totalInitialRemoteDiskSize,
  }));

export const marshalInstancePoolAwsAttributesSchema: z.ZodType = z
  .object({
    availability: z.string().optional(),
    zoneId: z.string().optional(),
    spotBidPricePercent: z.number().int().optional(),
    instanceProfileArn: z.string().optional(),
  })
  .transform(d => ({
    availability: d.availability,
    zone_id: d.zoneId,
    spot_bid_price_percent: d.spotBidPricePercent,
    instance_profile_arn: d.instanceProfileArn,
  }));

export const marshalInstancePoolAzureAttributesSchema: z.ZodType = z
  .object({
    availability: z.string().optional(),
    spotBidMaxPrice: z.number().optional(),
    capacityReservationGroup: z.string().optional(),
  })
  .transform(d => ({
    availability: d.availability,
    spot_bid_max_price: d.spotBidMaxPrice,
    capacity_reservation_group: d.capacityReservationGroup,
  }));

export const marshalInstancePoolGcpAttributesSchema: z.ZodType = z
  .object({
    gcpAvailability: z.string().optional(),
    localSsdCount: z.number().int().optional(),
    zoneId: z.string().optional(),
  })
  .transform(d => ({
    gcp_availability: d.gcpAvailability,
    local_ssd_count: d.localSsdCount,
    zone_id: d.zoneId,
  }));

export const marshalInstancePoolStatsSchema: z.ZodType = z
  .object({
    usedCount: z.number().int().optional(),
    idleCount: z.number().int().optional(),
    pendingUsedCount: z.number().int().optional(),
    pendingIdleCount: z.number().int().optional(),
  })
  .transform(d => ({
    used_count: d.usedCount,
    idle_count: d.idleCount,
    pending_used_count: d.pendingUsedCount,
    pending_idle_count: d.pendingIdleCount,
  }));

export const marshalInstancePoolStatusSchema: z.ZodType = z
  .object({
    pendingInstanceErrors: z
      .array(z.lazy(() => marshalPendingInstanceErrorSchema))
      .optional(),
  })
  .transform(d => ({
    pending_instance_errors: d.pendingInstanceErrors,
  }));

export const marshalListInstancePoolsRequestSchema: z.ZodType = z.object({});

export const marshalListInstancePoolsResponseSchema: z.ZodType = z
  .object({
    instancePools: z
      .array(z.lazy(() => marshalInstancePoolAndStatsSchema))
      .optional(),
  })
  .transform(d => ({
    instance_pools: d.instancePools,
  }));

export const marshalNodeTypeFlexibilitySchema: z.ZodType = z
  .object({
    alternateNodeTypeIds: z.array(z.string()).optional(),
    awsContextId: z.string().optional(),
  })
  .transform(d => ({
    alternate_node_type_ids: d.alternateNodeTypeIds,
    aws_context_id: d.awsContextId,
  }));

export const marshalPendingInstanceErrorSchema: z.ZodType = z
  .object({
    instanceId: z.string().optional(),
    message: z.string().optional(),
  })
  .transform(d => ({
    instance_id: d.instanceId,
    message: d.message,
  }));

/** Converts CreateInstancePoolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateInstancePoolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateInstancePoolRequest): string =>
    jsonBigint.stringify(marshalCreateInstancePoolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateInstancePoolRequest =>
    unmarshalCreateInstancePoolRequestSchema.parse(parseJson(json)),
};

/** Converts CreateInstancePoolResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateInstancePoolResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateInstancePoolResponse): string =>
    jsonBigint.stringify(
      marshalCreateInstancePoolResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateInstancePoolResponse =>
    unmarshalCreateInstancePoolResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteInstancePoolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInstancePoolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInstancePoolRequest): string =>
    jsonBigint.stringify(marshalDeleteInstancePoolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInstancePoolRequest =>
    unmarshalDeleteInstancePoolRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteInstancePoolResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInstancePoolResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInstancePoolResponse): string =>
    jsonBigint.stringify(
      marshalDeleteInstancePoolResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInstancePoolResponse =>
    unmarshalDeleteInstancePoolResponseSchema.parse(parseJson(json)),
};

/** Converts DiskSpec messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DiskSpec = {
  /** Returns the JSON of the message. */
  toJson: (message: DiskSpec): string =>
    jsonBigint.stringify(marshalDiskSpecSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DiskSpec =>
    unmarshalDiskSpecSchema.parse(parseJson(json)),
};

/** Converts DiskType messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DiskType = {
  /** Returns the JSON of the message. */
  toJson: (message: DiskType): string =>
    jsonBigint.stringify(marshalDiskTypeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DiskType =>
    unmarshalDiskTypeSchema.parse(parseJson(json)),
};

/** Converts DockerBasicAuth messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DockerBasicAuth = {
  /** Returns the JSON of the message. */
  toJson: (message: DockerBasicAuth): string =>
    jsonBigint.stringify(marshalDockerBasicAuthSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DockerBasicAuth =>
    unmarshalDockerBasicAuthSchema.parse(parseJson(json)),
};

/** Converts DockerImage messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DockerImage = {
  /** Returns the JSON of the message. */
  toJson: (message: DockerImage): string =>
    jsonBigint.stringify(marshalDockerImageSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DockerImage =>
    unmarshalDockerImageSchema.parse(parseJson(json)),
};

/** Converts EditInstancePoolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstancePoolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstancePoolRequest): string =>
    jsonBigint.stringify(marshalEditInstancePoolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditInstancePoolRequest =>
    unmarshalEditInstancePoolRequestSchema.parse(parseJson(json)),
};

/** Converts EditInstancePoolResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const EditInstancePoolResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: EditInstancePoolResponse): string =>
    jsonBigint.stringify(marshalEditInstancePoolResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): EditInstancePoolResponse =>
    unmarshalEditInstancePoolResponseSchema.parse(parseJson(json)),
};

/** Converts GetInstancePoolRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetInstancePoolRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetInstancePoolRequest): string =>
    jsonBigint.stringify(marshalGetInstancePoolRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetInstancePoolRequest =>
    unmarshalGetInstancePoolRequestSchema.parse(parseJson(json)),
};

/** Converts GetInstancePoolResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetInstancePoolResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetInstancePoolResponse): string =>
    jsonBigint.stringify(marshalGetInstancePoolResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetInstancePoolResponse =>
    unmarshalGetInstancePoolResponseSchema.parse(parseJson(json)),
};

/** Converts InstancePoolAndStats messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolAndStats = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolAndStats): string =>
    jsonBigint.stringify(marshalInstancePoolAndStatsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolAndStats =>
    unmarshalInstancePoolAndStatsSchema.parse(parseJson(json)),
};

/** Converts InstancePoolAwsAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolAwsAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolAwsAttributes): string =>
    jsonBigint.stringify(marshalInstancePoolAwsAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolAwsAttributes =>
    unmarshalInstancePoolAwsAttributesSchema.parse(parseJson(json)),
};

/** Converts InstancePoolAzureAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolAzureAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolAzureAttributes): string =>
    jsonBigint.stringify(
      marshalInstancePoolAzureAttributesSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolAzureAttributes =>
    unmarshalInstancePoolAzureAttributesSchema.parse(parseJson(json)),
};

/** Converts InstancePoolGcpAttributes messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolGcpAttributes = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolGcpAttributes): string =>
    jsonBigint.stringify(marshalInstancePoolGcpAttributesSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolGcpAttributes =>
    unmarshalInstancePoolGcpAttributesSchema.parse(parseJson(json)),
};

/** Converts InstancePoolStats messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolStats = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolStats): string =>
    jsonBigint.stringify(marshalInstancePoolStatsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolStats =>
    unmarshalInstancePoolStatsSchema.parse(parseJson(json)),
};

/** Converts InstancePoolStatus messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstancePoolStatus = {
  /** Returns the JSON of the message. */
  toJson: (message: InstancePoolStatus): string =>
    jsonBigint.stringify(marshalInstancePoolStatusSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstancePoolStatus =>
    unmarshalInstancePoolStatusSchema.parse(parseJson(json)),
};

/** Converts ListInstancePoolsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstancePoolsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstancePoolsRequest): string =>
    jsonBigint.stringify(marshalListInstancePoolsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstancePoolsRequest =>
    unmarshalListInstancePoolsRequestSchema.parse(parseJson(json)),
};

/** Converts ListInstancePoolsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstancePoolsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstancePoolsResponse): string =>
    jsonBigint.stringify(marshalListInstancePoolsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstancePoolsResponse =>
    unmarshalListInstancePoolsResponseSchema.parse(parseJson(json)),
};

/** Converts NodeTypeFlexibility messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const NodeTypeFlexibility = {
  /** Returns the JSON of the message. */
  toJson: (message: NodeTypeFlexibility): string =>
    jsonBigint.stringify(marshalNodeTypeFlexibilitySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): NodeTypeFlexibility =>
    unmarshalNodeTypeFlexibilitySchema.parse(parseJson(json)),
};

/** Converts PendingInstanceError messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PendingInstanceError = {
  /** Returns the JSON of the message. */
  toJson: (message: PendingInstanceError): string =>
    jsonBigint.stringify(marshalPendingInstanceErrorSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PendingInstanceError =>
    unmarshalPendingInstanceErrorSchema.parse(parseJson(json)),
};
