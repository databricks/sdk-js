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
export const CmkUseCase = {
  /** Encryption for the control plane resources. */
  MANAGED_SERVICES: 'MANAGED_SERVICES',
  /** Encryption for the customer cloud resources. */
  STORAGE: 'STORAGE',
} as const;
export type CmkUseCase =
  | (typeof CmkUseCase)[keyof typeof CmkUseCase]
  | (string & {});

export interface AwsKeyInfoOutput {
  /** The AWS KMS key's Amazon Resource Name (ARN). */
  keyArn?: string | undefined;
  /** The AWS KMS key alias. */
  keyAlias?: string | undefined;
  /** The AWS KMS key region. */
  keyRegion?: string | undefined;
  /**
   * This field applies only if the `use_cases` property includes `STORAGE`. If this is set to true or omitted, the key is also used to encrypt
   * cluster EBS volumes. If you do not want to use this key for encrypting EBS volumes, set to false.
   */
  reuseKeyForClusterVolumes?: boolean | undefined;
}

export interface AzureKeyInfo {
  /** The base URI of the KeyVault. */
  keyVaultUri?: string | undefined;
  /** The name of the key in KeyVault. */
  keyName?: string | undefined;
  /** The current key version. */
  version?: string | undefined;
  /** The tenant id where the KeyVault lives. */
  tenantId?: string | undefined;
  /**
   * The Disk Encryption Set id that is used to represent the key info used for
   * Managed Disk BYOK use case
   */
  diskEncryptionSetId?: string | undefined;
  /**
   * The structure to store key access credential
   * This is set if the Managed Identity is being used to access the Azure Key Vault key.
   */
  keyAccessConfiguration?: KeyAccessConfiguration | undefined;
}

export interface CreateAwsKeyInfo {
  /** The AWS KMS key's Amazon Resource Name (ARN). */
  keyArn?: string | undefined;
  /** The AWS KMS key alias. */
  keyAlias?: string | undefined;
  /** The AWS KMS key region. */
  keyRegion?: string | undefined;
  /**
   * This field applies only if the `use_cases` property includes `STORAGE`. If this is set to true or omitted, the key is also used to encrypt
   * cluster EBS volumes. If you do not want to use this key for encrypting EBS volumes, set to false.
   */
  reuseKeyForClusterVolumes?: boolean | undefined;
}

export interface CreateAzureKeyInfo {
  /** The base URI of the KeyVault. */
  keyVaultUri?: string | undefined;
  /** The name of the key in KeyVault. */
  keyName?: string | undefined;
  /** The current key version. */
  version?: string | undefined;
  /** The tenant id where the KeyVault lives. */
  tenantId?: string | undefined;
  /**
   * The Disk Encryption Set id that is used to represent the key info used for
   * Managed Disk BYOK use case
   */
  diskEncryptionSetId?: string | undefined;
  /**
   * The structure to store key access credential
   * This is set if the Managed Identity is being used to access the Azure Key Vault key.
   */
  keyAccessConfiguration?: KeyAccessConfiguration | undefined;
}

export interface CreateCustomerManagedKeyRequest {
  accountId?: string | undefined;
  /**
   * (-- The key information. Exactly one of aws_key_info, gcp_key_info, or
   * azure_key_info must be set, matching the cloud of the account. --)
   */
  keyInfo?:
    | {$case: 'awsKeyInfo'; awsKeyInfo: CreateAwsKeyInfo}
    | {$case: 'gcpKeyInfo'; gcpKeyInfo: CreateGcpKeyInfo}
    | {$case: 'azureKeyInfo'; azureKeyInfo: CreateAzureKeyInfo}
    | undefined;
  /** The cases that the key can be used for. */
  useCases?: CmkUseCase[] | undefined;
}

export interface CreateGcpKeyInfo {
  /**
   * Globally unique kms key resource id of the form
   * projects/testProjectId/locations/us-east4/keyRings/gcpCmkKeyRing/cryptoKeys/cmk-eastus4
   */
  kmsKeyId?: string | undefined;
  /**
   * Globally unique service account email that has access to the KMS key.
   * The service account exists within the Databricks CP project.
   */
  gcpServiceAccount?: GcpServiceAccount | undefined;
  /**
   * When true, <Databricks> will not use OAuth to grant the service account
   * access to the KMS key. The customer is responsible for granting access
   * manually.
   */
  manual?: boolean | undefined;
}

export interface CustomerManagedKey {
  /** ID of the encryption key configuration object. */
  customerManagedKeyId?: string | undefined;
  /** Time in epoch milliseconds when the customer key was created. */
  creationTime?: bigint | undefined;
  /** The <Databricks> account ID that holds the customer-managed key. */
  accountId?: string | undefined;
  /**
   * (-- The key information, if aws_key_info is defined, it's a AWS Databricks object.
   * If azure_key_info is defined, it's an Azure Databricks customer key object. --)
   */
  keyInfo?:
    | {$case: 'awsKeyInfo'; awsKeyInfo: AwsKeyInfoOutput}
    | {$case: 'azureKeyInfo'; azureKeyInfo: AzureKeyInfo}
    | {$case: 'gcpKeyInfo'; gcpKeyInfo: GcpKeyInfo}
    | undefined;
  /** The cases that the key can be used for. */
  useCases?: CmkUseCase[] | undefined;
}

export interface DeleteCustomerManagedKeyRequest {
  /** <Databricks> encryption key configuration ID. */
  customerManagedKeyId?: string | undefined;
  accountId?: string | undefined;
}

export interface GcpKeyInfo {
  /**
   * Globally unique kms key resource id of the form
   * projects/testProjectId/locations/us-east4/keyRings/gcpCmkKeyRing/cryptoKeys/cmk-eastus4
   */
  kmsKeyId?: string | undefined;
  /**
   * Globally unique service account email that has access to the KMS key.
   * The service account exists within the Databricks CP project.
   */
  gcpServiceAccount?: GcpServiceAccount | undefined;
  /**
   * When true, <Databricks> will not use OAuth to grant the service account
   * access to the KMS key. The customer is responsible for granting access
   * manually.
   */
  manual?: boolean | undefined;
}

export interface GcpServiceAccount {
  serviceAccountEmail?: string | undefined;
}

export interface GetCustomerManagedKeyRequest {
  /** <Databricks> encryption key configuration ID. */
  customerManagedKeyId?: string | undefined;
  accountId?: string | undefined;
}

/** The credential ID that is used to access the key vault. */
export interface KeyAccessConfiguration {
  credentialId?: string | undefined;
}

export interface ListCustomerManagedKeyRequest {
  accountId?: string | undefined;
}

export interface ListCustomerManagedKeyResponse {
  customerManagedKeys?: CustomerManagedKey[] | undefined;
}

export const unmarshalAwsKeyInfoOutputSchema: z.ZodType<AwsKeyInfoOutput> = z
  .object({
    key_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    reuse_key_for_cluster_volumes: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    keyArn: d.key_arn,
    keyAlias: d.key_alias,
    keyRegion: d.key_region,
    reuseKeyForClusterVolumes: d.reuse_key_for_cluster_volumes,
  }));

export const unmarshalAzureKeyInfoSchema: z.ZodType<AzureKeyInfo> = z
  .object({
    key_vault_uri: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tenant_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    disk_encryption_set_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_access_configuration: z
      .lazy(() => unmarshalKeyAccessConfigurationSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    keyVaultUri: d.key_vault_uri,
    keyName: d.key_name,
    version: d.version,
    tenantId: d.tenant_id,
    diskEncryptionSetId: d.disk_encryption_set_id,
    keyAccessConfiguration: d.key_access_configuration,
  }));

export const unmarshalCreateAwsKeyInfoSchema: z.ZodType<CreateAwsKeyInfo> = z
  .object({
    key_arn: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    key_region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    reuse_key_for_cluster_volumes: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    keyArn: d.key_arn,
    keyAlias: d.key_alias,
    keyRegion: d.key_region,
    reuseKeyForClusterVolumes: d.reuse_key_for_cluster_volumes,
  }));

export const unmarshalCreateAzureKeyInfoSchema: z.ZodType<CreateAzureKeyInfo> =
  z
    .object({
      key_vault_uri: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tenant_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      disk_encryption_set_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      key_access_configuration: z
        .lazy(() => unmarshalKeyAccessConfigurationSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      keyVaultUri: d.key_vault_uri,
      keyName: d.key_name,
      version: d.version,
      tenantId: d.tenant_id,
      diskEncryptionSetId: d.disk_encryption_set_id,
      keyAccessConfiguration: d.key_access_configuration,
    }));

export const unmarshalCreateCustomerManagedKeyRequestSchema: z.ZodType<CreateCustomerManagedKeyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_key_info: z
        .lazy(() => unmarshalCreateAwsKeyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_key_info: z
        .lazy(() => unmarshalCreateGcpKeyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_key_info: z
        .lazy(() => unmarshalCreateAzureKeyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      use_cases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.aws_key_info, d.gcp_key_info, d.azure_key_info].filter(
          v => v !== undefined
        ).length <= 1,
      {
        message:
          'CreateCustomerManagedKeyRequest.KeyInfo: multiple oneof members set',
      }
    )
    .transform(d => ({
      accountId: d.account_id,
      keyInfo:
        d.aws_key_info !== undefined
          ? {$case: 'awsKeyInfo' as const, awsKeyInfo: d.aws_key_info}
          : d.gcp_key_info !== undefined
            ? {$case: 'gcpKeyInfo' as const, gcpKeyInfo: d.gcp_key_info}
            : d.azure_key_info !== undefined
              ? {$case: 'azureKeyInfo' as const, azureKeyInfo: d.azure_key_info}
              : undefined,
      useCases: d.use_cases,
    }));

export const unmarshalCreateGcpKeyInfoSchema: z.ZodType<CreateGcpKeyInfo> = z
  .object({
    kms_key_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    gcp_service_account: z
      .lazy(() => unmarshalGcpServiceAccountSchema)
      .nullish()
      .transform(v => v ?? undefined),
    manual: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    kmsKeyId: d.kms_key_id,
    gcpServiceAccount: d.gcp_service_account,
    manual: d.manual,
  }));

export const unmarshalCustomerManagedKeySchema: z.ZodType<CustomerManagedKey> =
  z
    .object({
      customer_managed_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creation_time: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      aws_key_info: z
        .lazy(() => unmarshalAwsKeyInfoOutputSchema)
        .nullish()
        .transform(v => v ?? undefined),
      azure_key_info: z
        .lazy(() => unmarshalAzureKeyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      gcp_key_info: z
        .lazy(() => unmarshalGcpKeyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      use_cases: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.aws_key_info, d.azure_key_info, d.gcp_key_info].filter(
          v => v !== undefined
        ).length <= 1,
      {message: 'CustomerManagedKey.KeyInfo: multiple oneof members set'}
    )
    .transform(d => ({
      customerManagedKeyId: d.customer_managed_key_id,
      creationTime: d.creation_time,
      accountId: d.account_id,
      keyInfo:
        d.aws_key_info !== undefined
          ? {$case: 'awsKeyInfo' as const, awsKeyInfo: d.aws_key_info}
          : d.azure_key_info !== undefined
            ? {$case: 'azureKeyInfo' as const, azureKeyInfo: d.azure_key_info}
            : d.gcp_key_info !== undefined
              ? {$case: 'gcpKeyInfo' as const, gcpKeyInfo: d.gcp_key_info}
              : undefined,
      useCases: d.use_cases,
    }));

export const unmarshalDeleteCustomerManagedKeyRequestSchema: z.ZodType<DeleteCustomerManagedKeyRequest> =
  z
    .object({
      customer_managed_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customerManagedKeyId: d.customer_managed_key_id,
      accountId: d.account_id,
    }));

export const unmarshalGcpKeyInfoSchema: z.ZodType<GcpKeyInfo> = z
  .object({
    kms_key_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    gcp_service_account: z
      .lazy(() => unmarshalGcpServiceAccountSchema)
      .nullish()
      .transform(v => v ?? undefined),
    manual: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    kmsKeyId: d.kms_key_id,
    gcpServiceAccount: d.gcp_service_account,
    manual: d.manual,
  }));

export const unmarshalGcpServiceAccountSchema: z.ZodType<GcpServiceAccount> = z
  .object({
    service_account_email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    serviceAccountEmail: d.service_account_email,
  }));

export const unmarshalGetCustomerManagedKeyRequestSchema: z.ZodType<GetCustomerManagedKeyRequest> =
  z
    .object({
      customer_managed_key_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customerManagedKeyId: d.customer_managed_key_id,
      accountId: d.account_id,
    }));

export const unmarshalKeyAccessConfigurationSchema: z.ZodType<KeyAccessConfiguration> =
  z
    .object({
      credential_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      credentialId: d.credential_id,
    }));

export const unmarshalListCustomerManagedKeyRequestSchema: z.ZodType<ListCustomerManagedKeyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
    }));

export const unmarshalListCustomerManagedKeyResponseSchema: z.ZodType<ListCustomerManagedKeyResponse> =
  z
    .object({
      customer_managed_keys: z
        .array(z.lazy(() => unmarshalCustomerManagedKeySchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      customerManagedKeys: d.customer_managed_keys,
    }));

export const marshalAwsKeyInfoOutputSchema: z.ZodType = z
  .object({
    keyArn: z.string().optional(),
    keyAlias: z.string().optional(),
    keyRegion: z.string().optional(),
    reuseKeyForClusterVolumes: z.boolean().optional(),
  })
  .transform(d => ({
    key_arn: d.keyArn,
    key_alias: d.keyAlias,
    key_region: d.keyRegion,
    reuse_key_for_cluster_volumes: d.reuseKeyForClusterVolumes,
  }));

export const marshalAzureKeyInfoSchema: z.ZodType = z
  .object({
    keyVaultUri: z.string().optional(),
    keyName: z.string().optional(),
    version: z.string().optional(),
    tenantId: z.string().optional(),
    diskEncryptionSetId: z.string().optional(),
    keyAccessConfiguration: z
      .lazy(() => marshalKeyAccessConfigurationSchema)
      .optional(),
  })
  .transform(d => ({
    key_vault_uri: d.keyVaultUri,
    key_name: d.keyName,
    version: d.version,
    tenant_id: d.tenantId,
    disk_encryption_set_id: d.diskEncryptionSetId,
    key_access_configuration: d.keyAccessConfiguration,
  }));

export const marshalCreateAwsKeyInfoSchema: z.ZodType = z
  .object({
    keyArn: z.string().optional(),
    keyAlias: z.string().optional(),
    keyRegion: z.string().optional(),
    reuseKeyForClusterVolumes: z.boolean().optional(),
  })
  .transform(d => ({
    key_arn: d.keyArn,
    key_alias: d.keyAlias,
    key_region: d.keyRegion,
    reuse_key_for_cluster_volumes: d.reuseKeyForClusterVolumes,
  }));

export const marshalCreateAzureKeyInfoSchema: z.ZodType = z
  .object({
    keyVaultUri: z.string().optional(),
    keyName: z.string().optional(),
    version: z.string().optional(),
    tenantId: z.string().optional(),
    diskEncryptionSetId: z.string().optional(),
    keyAccessConfiguration: z
      .lazy(() => marshalKeyAccessConfigurationSchema)
      .optional(),
  })
  .transform(d => ({
    key_vault_uri: d.keyVaultUri,
    key_name: d.keyName,
    version: d.version,
    tenant_id: d.tenantId,
    disk_encryption_set_id: d.diskEncryptionSetId,
    key_access_configuration: d.keyAccessConfiguration,
  }));

export const marshalCreateCustomerManagedKeyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    keyInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsKeyInfo'),
          awsKeyInfo: z.lazy(() => marshalCreateAwsKeyInfoSchema),
        }),
        z.object({
          $case: z.literal('gcpKeyInfo'),
          gcpKeyInfo: z.lazy(() => marshalCreateGcpKeyInfoSchema),
        }),
        z.object({
          $case: z.literal('azureKeyInfo'),
          azureKeyInfo: z.lazy(() => marshalCreateAzureKeyInfoSchema),
        }),
      ])
      .optional(),
    useCases: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    ...(d.keyInfo?.$case === 'awsKeyInfo' && {
      aws_key_info: d.keyInfo.awsKeyInfo,
    }),
    ...(d.keyInfo?.$case === 'gcpKeyInfo' && {
      gcp_key_info: d.keyInfo.gcpKeyInfo,
    }),
    ...(d.keyInfo?.$case === 'azureKeyInfo' && {
      azure_key_info: d.keyInfo.azureKeyInfo,
    }),
    use_cases: d.useCases,
  }));

export const marshalCreateGcpKeyInfoSchema: z.ZodType = z
  .object({
    kmsKeyId: z.string().optional(),
    gcpServiceAccount: z.lazy(() => marshalGcpServiceAccountSchema).optional(),
    manual: z.boolean().optional(),
  })
  .transform(d => ({
    kms_key_id: d.kmsKeyId,
    gcp_service_account: d.gcpServiceAccount,
    manual: d.manual,
  }));

export const marshalCustomerManagedKeySchema: z.ZodType = z
  .object({
    customerManagedKeyId: z.string().optional(),
    creationTime: z.bigint().optional(),
    accountId: z.string().optional(),
    keyInfo: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('awsKeyInfo'),
          awsKeyInfo: z.lazy(() => marshalAwsKeyInfoOutputSchema),
        }),
        z.object({
          $case: z.literal('azureKeyInfo'),
          azureKeyInfo: z.lazy(() => marshalAzureKeyInfoSchema),
        }),
        z.object({
          $case: z.literal('gcpKeyInfo'),
          gcpKeyInfo: z.lazy(() => marshalGcpKeyInfoSchema),
        }),
      ])
      .optional(),
    useCases: z.array(z.string()).optional(),
  })
  .transform(d => ({
    customer_managed_key_id: d.customerManagedKeyId,
    creation_time: d.creationTime,
    account_id: d.accountId,
    ...(d.keyInfo?.$case === 'awsKeyInfo' && {
      aws_key_info: d.keyInfo.awsKeyInfo,
    }),
    ...(d.keyInfo?.$case === 'azureKeyInfo' && {
      azure_key_info: d.keyInfo.azureKeyInfo,
    }),
    ...(d.keyInfo?.$case === 'gcpKeyInfo' && {
      gcp_key_info: d.keyInfo.gcpKeyInfo,
    }),
    use_cases: d.useCases,
  }));

export const marshalDeleteCustomerManagedKeyRequestSchema: z.ZodType = z
  .object({
    customerManagedKeyId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    customer_managed_key_id: d.customerManagedKeyId,
    account_id: d.accountId,
  }));

export const marshalGcpKeyInfoSchema: z.ZodType = z
  .object({
    kmsKeyId: z.string().optional(),
    gcpServiceAccount: z.lazy(() => marshalGcpServiceAccountSchema).optional(),
    manual: z.boolean().optional(),
  })
  .transform(d => ({
    kms_key_id: d.kmsKeyId,
    gcp_service_account: d.gcpServiceAccount,
    manual: d.manual,
  }));

export const marshalGcpServiceAccountSchema: z.ZodType = z
  .object({
    serviceAccountEmail: z.string().optional(),
  })
  .transform(d => ({
    service_account_email: d.serviceAccountEmail,
  }));

export const marshalGetCustomerManagedKeyRequestSchema: z.ZodType = z
  .object({
    customerManagedKeyId: z.string().optional(),
    accountId: z.string().optional(),
  })
  .transform(d => ({
    customer_managed_key_id: d.customerManagedKeyId,
    account_id: d.accountId,
  }));

export const marshalKeyAccessConfigurationSchema: z.ZodType = z
  .object({
    credentialId: z.string().optional(),
  })
  .transform(d => ({
    credential_id: d.credentialId,
  }));

export const marshalListCustomerManagedKeyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
  }));

export const marshalListCustomerManagedKeyResponseSchema: z.ZodType = z
  .object({
    customerManagedKeys: z
      .array(z.lazy(() => marshalCustomerManagedKeySchema))
      .optional(),
  })
  .transform(d => ({
    customer_managed_keys: d.customerManagedKeys,
  }));

/** Converts AwsKeyInfoOutput messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AwsKeyInfoOutput = {
  /** Returns the JSON of the message. */
  toJson: (message: AwsKeyInfoOutput): string =>
    jsonBigint.stringify(marshalAwsKeyInfoOutputSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AwsKeyInfoOutput =>
    unmarshalAwsKeyInfoOutputSchema.parse(parseJson(json)),
};

/** Converts AzureKeyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AzureKeyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: AzureKeyInfo): string =>
    jsonBigint.stringify(marshalAzureKeyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AzureKeyInfo =>
    unmarshalAzureKeyInfoSchema.parse(parseJson(json)),
};

/** Converts CreateAwsKeyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAwsKeyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAwsKeyInfo): string =>
    jsonBigint.stringify(marshalCreateAwsKeyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAwsKeyInfo =>
    unmarshalCreateAwsKeyInfoSchema.parse(parseJson(json)),
};

/** Converts CreateAzureKeyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAzureKeyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAzureKeyInfo): string =>
    jsonBigint.stringify(marshalCreateAzureKeyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAzureKeyInfo =>
    unmarshalCreateAzureKeyInfoSchema.parse(parseJson(json)),
};

/** Converts CreateCustomerManagedKeyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCustomerManagedKeyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCustomerManagedKeyRequest): string =>
    jsonBigint.stringify(
      marshalCreateCustomerManagedKeyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCustomerManagedKeyRequest =>
    unmarshalCreateCustomerManagedKeyRequestSchema.parse(parseJson(json)),
};

/** Converts CreateGcpKeyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateGcpKeyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateGcpKeyInfo): string =>
    jsonBigint.stringify(marshalCreateGcpKeyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateGcpKeyInfo =>
    unmarshalCreateGcpKeyInfoSchema.parse(parseJson(json)),
};

/** Converts CustomerManagedKey messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomerManagedKey = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomerManagedKey): string =>
    jsonBigint.stringify(marshalCustomerManagedKeySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomerManagedKey =>
    unmarshalCustomerManagedKeySchema.parse(parseJson(json)),
};

/** Converts DeleteCustomerManagedKeyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCustomerManagedKeyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCustomerManagedKeyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteCustomerManagedKeyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCustomerManagedKeyRequest =>
    unmarshalDeleteCustomerManagedKeyRequestSchema.parse(parseJson(json)),
};

/** Converts GcpKeyInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpKeyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpKeyInfo): string =>
    jsonBigint.stringify(marshalGcpKeyInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpKeyInfo =>
    unmarshalGcpKeyInfoSchema.parse(parseJson(json)),
};

/** Converts GcpServiceAccount messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GcpServiceAccount = {
  /** Returns the JSON of the message. */
  toJson: (message: GcpServiceAccount): string =>
    jsonBigint.stringify(marshalGcpServiceAccountSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GcpServiceAccount =>
    unmarshalGcpServiceAccountSchema.parse(parseJson(json)),
};

/** Converts GetCustomerManagedKeyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCustomerManagedKeyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCustomerManagedKeyRequest): string =>
    jsonBigint.stringify(
      marshalGetCustomerManagedKeyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCustomerManagedKeyRequest =>
    unmarshalGetCustomerManagedKeyRequestSchema.parse(parseJson(json)),
};

/** Converts KeyAccessConfiguration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const KeyAccessConfiguration = {
  /** Returns the JSON of the message. */
  toJson: (message: KeyAccessConfiguration): string =>
    jsonBigint.stringify(marshalKeyAccessConfigurationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): KeyAccessConfiguration =>
    unmarshalKeyAccessConfigurationSchema.parse(parseJson(json)),
};

/** Converts ListCustomerManagedKeyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomerManagedKeyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomerManagedKeyRequest): string =>
    jsonBigint.stringify(
      marshalListCustomerManagedKeyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomerManagedKeyRequest =>
    unmarshalListCustomerManagedKeyRequestSchema.parse(parseJson(json)),
};

/** Converts ListCustomerManagedKeyResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomerManagedKeyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomerManagedKeyResponse): string =>
    jsonBigint.stringify(
      marshalListCustomerManagedKeyResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomerManagedKeyResponse =>
    unmarshalListCustomerManagedKeyResponseSchema.parse(parseJson(json)),
};
