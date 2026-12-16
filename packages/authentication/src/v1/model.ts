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

export interface CreateAccountFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /**
   * The identifier for the federation policy. The identifier must contain only lowercase
   * alphanumeric characters, numbers, hyphens, and slashes. If unspecified, the id will be
   * assigned by <Databricks>.
   */
  policyId?: string | undefined;
  policy?: FederationPolicy | undefined;
}

export interface CreateServicePrincipalFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /**
   * The identifier for the federation policy. The identifier must contain only lowercase
   * alphanumeric characters, numbers, hyphens, and slashes. If unspecified, the id will be
   * assigned by <Databricks>.
   */
  policyId?: string | undefined;
  policy?: FederationPolicy | undefined;
}

export interface CreateServicePrincipalSecretRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The service principal ID. */
  servicePrincipal?: string | undefined;
  /** The lifetime of the secret in seconds. If this parameter is not provided, the secret will have a default lifetime of 730 days (63072000s). */
  lifetime?: Temporal.Duration | undefined;
  /**
   * OAuth API scopes to bind to the secret; a minted token cannot exceed them.
   * Empty = unrestricted (all-apis). E.g. all-apis, sql, iam.groups:read.
   */
  scopes?: string[] | undefined;
}

export interface CreateServicePrincipalSecretResponse {
  /** ID of the secret */
  id?: string | undefined;
  /** Secret Value */
  secret?: string | undefined;
  /** Secret Hash */
  secretHash?: string | undefined;
  /** UTC time when the secret was created */
  createTime?: string | undefined;
  /** UTC time when the secret was updated */
  updateTime?: string | undefined;
  /** Status of the secret */
  status?: string | undefined;
  /** UTC time when the secret will expire. If the field is not present, the secret does not expire. */
  expireTime?: Temporal.Instant | undefined;
  /** OAuth API scopes bound to this secret. Empty = unrestricted (all-apis). */
  scopes?: string[] | undefined;
}

export interface DeleteAccountFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
}

export interface DeleteServicePrincipalFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
}

export interface DeleteServicePrincipalSecretRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The service principal ID. */
  servicePrincipal?: string | undefined;
  /** The secret ID. */
  secretId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteServicePrincipalSecretResponse {}

export interface FederationPolicy {
  /**
   * Resource name for the federation policy. Example values include
   * `accounts/<account-id>/federationPolicies/my-federation-policy` for Account Federation Policies, and
   * `accounts/<account-id>/servicePrincipals/<service-principal-id>/federationPolicies/my-federation-policy`
   * for Service Principal Federation Policies. Typically an output parameter, which does not need to be
   * specified in create or update requests. If specified in a request, must match the value in the
   * request URL.
   */
  name?: string | undefined;
  /** Description of the federation policy. */
  description?: string | undefined;
  policy?:
    | {
        $case: 'oidcPolicy';
        /**
         * audit_mode INCLUDE is required on both this message field and its leaf fields so the OIDC
         * policy configuration is captured in create/update audit logs (see go/auditlogs).
         */
        oidcPolicy: OidcFederationPolicy;
      }
    | undefined;
  /** Creation time of the federation policy. */
  createTime?: Temporal.Instant | undefined;
  /** Last update time of the federation policy. */
  updateTime?: Temporal.Instant | undefined;
  /** Unique, immutable id of the federation policy. */
  uid?: string | undefined;
  /** The service principal ID that this federation policy applies to. Output only. Only set for service principal federation policies. */
  servicePrincipalId?: bigint | undefined;
  /** The ID of the federation policy. Output only. */
  policyId?: string | undefined;
}

export interface GetAccountFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
}

export interface GetServicePrincipalFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
}

export interface ListAccountFederationPoliciesRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  pageSize?: number | undefined;
  pageToken?: string | undefined;
}

export interface ListFederationPoliciesResponse {
  policies?: FederationPolicy[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListServicePrincipalFederationPoliciesRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  pageSize?: number | undefined;
  pageToken?: string | undefined;
}

export interface ListServicePrincipalSecretsRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /**
   * The service principal ID. On the account endpoint, `-` lists the secrets of every service
   * principal in the account; that form is account-admin only and returns each secret with
   * service_principal_id set to its owner. On the workspace endpoint, `-` lists the secrets of the
   * service principals in the workspace that the caller may list secrets for, one page at a time,
   * and also sets service_principal_id on each secret. The caller must be a user, not the system.
   * Where the workspace listing is not enabled, the workspace endpoint rejects `-`. The workspace
   * form of `-` is in development; the per-principal form is GA.
   */
  servicePrincipal?: string | undefined;
  /**
   * An opaque page token which was the `next_page_token` in the response of the previous request to list the secrets for this service principal. Provide this token to retrieve the next page of secret entries.
   * When providing a `page_token`, all other parameters provided to the request must match the previous request.
   * To list all of the secrets for a service principal, it is necessary to continue requesting pages of entries until the response contains no `next_page_token`. Note that the number of entries returned must not be used to determine when the listing is complete.
   * Pagination applies only when `service_principal` is `-`. A request for a single service principal rejects a page token.
   * On the workspace endpoint, a page may hold no secrets while `next_page_token` is set, because the
   * page scans service principals and a principal the caller may not list contributes nothing.
   */
  pageToken?: string | undefined;
  /**
   * The maximum number of entries in one page of an account-wide (`-`) listing. On the account
   * endpoint, it counts secrets: omitted or zero selects the default of 100, and values above 1000
   * are reduced to 1000. On the workspace endpoint, it counts service principals scanned: omitted or
   * zero selects the default of 25, and values above 100 are reduced to 100. A negative value is
   * rejected with INVALID_PARAMETER_VALUE on both endpoints. A page may hold fewer secrets than this,
   * even none, while more pages remain. A single service principal's listing ignores it.
   */
  pageSize?: number | undefined;
}

export interface ListServicePrincipalSecretsResponse {
  /** List of the secrets */
  secrets?: ServicePrincipalSecret[] | undefined;
  /** A token, which can be sent as `page_token` to retrieve the next page. */
  nextPageToken?: string | undefined;
}

/** Specifies the policy to use for validating OIDC claims in your federated tokens. */
export interface OidcFederationPolicy {
  /** The required token issuer, as specified in the 'iss' claim of federated tokens. */
  issuer?: string | undefined;
  /**
   * The required token subject, as specified in the subject claim of federated tokens.
   * Must be specified for service principal federation policies. Must not be specified
   * for account federation policies.
   */
  subject?: string | undefined;
  /**
   * The allowed token audiences, as specified in the 'aud' claim of federated tokens.
   * The audience identifier is intended to represent the recipient of the token.
   * Can be any non-empty string value. As long as the audience in the token matches
   * at least one audience in the policy, the token is considered a match. If audiences
   * is unspecified, defaults to your <Databricks> account id.
   */
  audiences?: string[] | undefined;
  /**
   * The claim that contains the subject of the token. If unspecified, the default value
   * is 'sub'.
   */
  subjectClaim?: string | undefined;
  /**
   * URL of the public keys used to validate the signature of federated tokens, in
   * JWKS format. Most use cases should not need to specify this field. If jwks_uri
   * and jwks_json are both unspecified (recommended), <Databricks> automatically
   * fetches the public keys from your issuer’s well known endpoint. Databricks
   * strongly recommends relying on your issuer’s well known endpoint for discovering
   * public keys.
   */
  jwksUri?: string | undefined;
  /**
   * The public keys used to validate the signature of federated tokens, in JWKS format.
   * Most use cases should not need to specify this field. If jwks_uri and jwks_json
   * are both unspecified (recommended), <Databricks> automatically fetches the public
   * keys from your issuer’s well known endpoint. Databricks strongly recommends
   * relying on your issuer’s well known endpoint for discovering public keys.
   */
  jwksJson?: string | undefined;
}

export interface ServicePrincipalSecret {
  /** ID of the secret */
  id?: string | undefined;
  /** Secret Value */
  secret?: string | undefined;
  /** Secret Hash */
  secretHash?: string | undefined;
  /** UTC time when the secret was created */
  createTime?: string | undefined;
  /** UTC time when the secret was updated */
  updateTime?: string | undefined;
  /** Status of the secret */
  status?: string | undefined;
  /** UTC time when the secret will expire. If the field is not present, the secret does not expire. */
  expireTime?: Temporal.Instant | undefined;
  /** OAuth API scopes bound to this secret. Empty = unrestricted (all-apis). */
  scopes?: string[] | undefined;
}

export interface UpdateAccountFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
  policy?: FederationPolicy | undefined;
  /**
   * The field mask specifies which fields of the policy to update. To specify multiple fields
   * in the field mask, use comma as the separator (no space). The special value '*' indicates
   * that all fields should be updated (full replacement). If unspecified, all fields that are
   * set in the policy provided in the update request will overwrite the corresponding fields
   * in the existing policy. Example value: 'description,oidc_policy.audiences'.
   */
  updateMask?: FieldMask<FederationPolicy> | undefined;
}

export interface UpdateServicePrincipalFederationPolicyRequest {
  /** The account id for the federation policy. */
  accountId?: string | undefined;
  /** The service principal id for the federation policy. */
  servicePrincipalId?: bigint | undefined;
  /** The identifier for the federation policy. */
  policyId?: string | undefined;
  policy?: FederationPolicy | undefined;
  /**
   * The field mask specifies which fields of the policy to update. To specify multiple fields
   * in the field mask, use comma as the separator (no space). The special value '*' indicates
   * that all fields should be updated (full replacement). If unspecified, all fields that are
   * set in the policy provided in the update request will overwrite the corresponding fields
   * in the existing policy. Example value: 'description,oidc_policy.audiences'.
   */
  updateMask?: FieldMask<FederationPolicy> | undefined;
}

export const unmarshalCreateAccountFederationPolicyRequestSchema: z.ZodType<CreateAccountFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy: z
        .lazy(() => unmarshalFederationPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
      policy: d.policy,
    }));

export const unmarshalCreateServicePrincipalFederationPolicyRequestSchema: z.ZodType<CreateServicePrincipalFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy: z
        .lazy(() => unmarshalFederationPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
      policy: d.policy,
    }));

export const unmarshalCreateServicePrincipalSecretRequestSchema: z.ZodType<CreateServicePrincipalSecretRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      lifetime: z
        .string()
        .transform(s =>
          Temporal.Duration.from(
            s.startsWith('-')
              ? '-PT' + s.slice(1).toUpperCase()
              : 'PT' + s.toUpperCase()
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipal: d.service_principal,
      lifetime: d.lifetime,
      scopes: d.scopes,
    }));

export const unmarshalCreateServicePrincipalSecretResponseSchema: z.ZodType<CreateServicePrincipalSecretResponse> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_hash: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expire_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      secret: d.secret,
      secretHash: d.secret_hash,
      createTime: d.create_time,
      updateTime: d.update_time,
      status: d.status,
      expireTime: d.expire_time,
      scopes: d.scopes,
    }));

export const unmarshalDeleteAccountFederationPolicyRequestSchema: z.ZodType<DeleteAccountFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
    }));

export const unmarshalDeleteServicePrincipalFederationPolicyRequestSchema: z.ZodType<DeleteServicePrincipalFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
    }));

export const unmarshalDeleteServicePrincipalSecretRequestSchema: z.ZodType<DeleteServicePrincipalSecretRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipal: d.service_principal,
      secretId: d.secret_id,
    }));

export const unmarshalDeleteServicePrincipalSecretResponseSchema: z.ZodType<DeleteServicePrincipalSecretResponse> =
  z.object({});

export const unmarshalFederationPolicySchema: z.ZodType<FederationPolicy> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    oidc_policy: z
      .lazy(() => unmarshalOidcFederationPolicySchema)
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
    uid: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    service_principal_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    policy_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    policy:
      d.oidc_policy !== undefined
        ? {$case: 'oidcPolicy' as const, oidcPolicy: d.oidc_policy}
        : undefined,
    createTime: d.create_time,
    updateTime: d.update_time,
    uid: d.uid,
    servicePrincipalId: d.service_principal_id,
    policyId: d.policy_id,
  }));

export const unmarshalGetAccountFederationPolicyRequestSchema: z.ZodType<GetAccountFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
    }));

export const unmarshalGetServicePrincipalFederationPolicyRequestSchema: z.ZodType<GetServicePrincipalFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
    }));

export const unmarshalListAccountFederationPoliciesRequestSchema: z.ZodType<ListAccountFederationPoliciesRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListFederationPoliciesResponseSchema: z.ZodType<ListFederationPoliciesResponse> =
  z
    .object({
      policies: z
        .array(z.lazy(() => unmarshalFederationPolicySchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policies: d.policies,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListServicePrincipalFederationPoliciesRequestSchema: z.ZodType<ListServicePrincipalFederationPoliciesRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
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
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      pageSize: d.page_size,
      pageToken: d.page_token,
    }));

export const unmarshalListServicePrincipalSecretsRequestSchema: z.ZodType<ListServicePrincipalSecretsRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipal: d.service_principal,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListServicePrincipalSecretsResponseSchema: z.ZodType<ListServicePrincipalSecretsResponse> =
  z
    .object({
      secrets: z
        .array(z.lazy(() => unmarshalServicePrincipalSecretSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      secrets: d.secrets,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalOidcFederationPolicySchema: z.ZodType<OidcFederationPolicy> =
  z
    .object({
      issuer: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      subject: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      audiences: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      subject_claim: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      jwks_uri: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      jwks_json: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      issuer: d.issuer,
      subject: d.subject,
      audiences: d.audiences,
      subjectClaim: d.subject_claim,
      jwksUri: d.jwks_uri,
      jwksJson: d.jwks_json,
    }));

export const unmarshalServicePrincipalSecretSchema: z.ZodType<ServicePrincipalSecret> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      secret_hash: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      update_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      expire_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      secret: d.secret,
      secretHash: d.secret_hash,
      createTime: d.create_time,
      updateTime: d.update_time,
      status: d.status,
      expireTime: d.expire_time,
      scopes: d.scopes,
    }));

export const unmarshalUpdateAccountFederationPolicyRequestSchema: z.ZodType<UpdateAccountFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy: z
        .lazy(() => unmarshalFederationPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<FederationPolicy>(
            s,
            federationPolicyFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
      policy: d.policy,
      updateMask: d.update_mask,
    }));

export const unmarshalUpdateServicePrincipalFederationPolicyRequestSchema: z.ZodType<UpdateServicePrincipalFederationPolicyRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      service_principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      policy_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy: z
        .lazy(() => unmarshalFederationPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<FederationPolicy>(
            s,
            federationPolicyFieldMaskSchema
          )
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      servicePrincipalId: d.service_principal_id,
      policyId: d.policy_id,
      policy: d.policy,
      updateMask: d.update_mask,
    }));

export const marshalCreateAccountFederationPolicyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    policyId: z.string().optional(),
    policy: z.lazy(() => marshalFederationPolicySchema).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal_id: d.servicePrincipalId,
    policy_id: d.policyId,
    policy: d.policy,
  }));

export const marshalCreateServicePrincipalFederationPolicyRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      servicePrincipalId: z.bigint().optional(),
      policyId: z.string().optional(),
      policy: z.lazy(() => marshalFederationPolicySchema).optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      service_principal_id: d.servicePrincipalId,
      policy_id: d.policyId,
      policy: d.policy,
    }));

export const marshalCreateServicePrincipalSecretRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipal: z.string().optional(),
    lifetime: z
      .any()
      .transform((d: Temporal.Duration) => durationToWire(d))
      .optional(),
    scopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal: d.servicePrincipal,
    lifetime: d.lifetime,
    scopes: d.scopes,
  }));

export const marshalCreateServicePrincipalSecretResponseSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    secret: z.string().optional(),
    secretHash: z.string().optional(),
    createTime: z.string().optional(),
    updateTime: z.string().optional(),
    status: z.string().optional(),
    expireTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    scopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    secret: d.secret,
    secret_hash: d.secretHash,
    create_time: d.createTime,
    update_time: d.updateTime,
    status: d.status,
    expire_time: d.expireTime,
    scopes: d.scopes,
  }));

export const marshalDeleteAccountFederationPolicyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    policyId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal_id: d.servicePrincipalId,
    policy_id: d.policyId,
  }));

export const marshalDeleteServicePrincipalFederationPolicyRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      servicePrincipalId: z.bigint().optional(),
      policyId: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      service_principal_id: d.servicePrincipalId,
      policy_id: d.policyId,
    }));

export const marshalDeleteServicePrincipalSecretRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipal: z.string().optional(),
    secretId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal: d.servicePrincipal,
    secret_id: d.secretId,
  }));

export const marshalDeleteServicePrincipalSecretResponseSchema: z.ZodType =
  z.object({});

export const marshalFederationPolicySchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    description: z.string().optional(),
    policy: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('oidcPolicy'),
          oidcPolicy: z.lazy(() => marshalOidcFederationPolicySchema),
        }),
      ])
      .optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    uid: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    policyId: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    description: d.description,
    ...(d.policy?.$case === 'oidcPolicy' && {oidc_policy: d.policy.oidcPolicy}),
    create_time: d.createTime,
    update_time: d.updateTime,
    uid: d.uid,
    service_principal_id: d.servicePrincipalId,
    policy_id: d.policyId,
  }));

export const marshalGetAccountFederationPolicyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    policyId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal_id: d.servicePrincipalId,
    policy_id: d.policyId,
  }));

export const marshalGetServicePrincipalFederationPolicyRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      servicePrincipalId: z.bigint().optional(),
      policyId: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      service_principal_id: d.servicePrincipalId,
      policy_id: d.policyId,
    }));

export const marshalListAccountFederationPoliciesRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal_id: d.servicePrincipalId,
    page_size: d.pageSize,
    page_token: d.pageToken,
  }));

export const marshalListFederationPoliciesResponseSchema: z.ZodType = z
  .object({
    policies: z.array(z.lazy(() => marshalFederationPolicySchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    policies: d.policies,
    next_page_token: d.nextPageToken,
  }));

export const marshalListServicePrincipalFederationPoliciesRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      servicePrincipalId: z.bigint().optional(),
      pageSize: z.number().int().optional(),
      pageToken: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      service_principal_id: d.servicePrincipalId,
      page_size: d.pageSize,
      page_token: d.pageToken,
    }));

export const marshalListServicePrincipalSecretsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipal: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal: d.servicePrincipal,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListServicePrincipalSecretsResponseSchema: z.ZodType = z
  .object({
    secrets: z
      .array(z.lazy(() => marshalServicePrincipalSecretSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    secrets: d.secrets,
    next_page_token: d.nextPageToken,
  }));

export const marshalOidcFederationPolicySchema: z.ZodType = z
  .object({
    issuer: z.string().optional(),
    subject: z.string().optional(),
    audiences: z.array(z.string()).optional(),
    subjectClaim: z.string().optional(),
    jwksUri: z.string().optional(),
    jwksJson: z.string().optional(),
  })
  .transform(d => ({
    issuer: d.issuer,
    subject: d.subject,
    audiences: d.audiences,
    subject_claim: d.subjectClaim,
    jwks_uri: d.jwksUri,
    jwks_json: d.jwksJson,
  }));

export const marshalServicePrincipalSecretSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    secret: z.string().optional(),
    secretHash: z.string().optional(),
    createTime: z.string().optional(),
    updateTime: z.string().optional(),
    status: z.string().optional(),
    expireTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    scopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    id: d.id,
    secret: d.secret,
    secret_hash: d.secretHash,
    create_time: d.createTime,
    update_time: d.updateTime,
    status: d.status,
    expire_time: d.expireTime,
    scopes: d.scopes,
  }));

export const marshalUpdateAccountFederationPolicyRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    servicePrincipalId: z.bigint().optional(),
    policyId: z.string().optional(),
    policy: z.lazy(() => marshalFederationPolicySchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    service_principal_id: d.servicePrincipalId,
    policy_id: d.policyId,
    policy: d.policy,
    update_mask: d.updateMask,
  }));

export const marshalUpdateServicePrincipalFederationPolicyRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      servicePrincipalId: z.bigint().optional(),
      policyId: z.string().optional(),
      policy: z.lazy(() => marshalFederationPolicySchema).optional(),
      updateMask: z
        .any()
        .transform((m: FieldMask) => m.toString())
        .optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      service_principal_id: d.servicePrincipalId,
      policy_id: d.policyId,
      policy: d.policy,
      update_mask: d.updateMask,
    }));

const federationPolicyFieldMaskSchema: FieldMaskSchema = {
  createTime: {wire: 'create_time'},
  description: {wire: 'description'},
  name: {wire: 'name'},
  oidcPolicy: {
    wire: 'oidc_policy',
    children: () => oidcFederationPolicyFieldMaskSchema,
  },
  policyId: {wire: 'policy_id'},
  servicePrincipalId: {wire: 'service_principal_id'},
  uid: {wire: 'uid'},
  updateTime: {wire: 'update_time'},
};

export function federationPolicyFieldMask(
  ...paths: string[]
): FieldMask<FederationPolicy> {
  return FieldMask.build<FederationPolicy>(
    paths,
    federationPolicyFieldMaskSchema
  );
}

const oidcFederationPolicyFieldMaskSchema: FieldMaskSchema = {
  audiences: {wire: 'audiences'},
  issuer: {wire: 'issuer'},
  jwksJson: {wire: 'jwks_json'},
  jwksUri: {wire: 'jwks_uri'},
  subject: {wire: 'subject'},
  subjectClaim: {wire: 'subject_claim'},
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

// Returns a duration's total nanoseconds. A day counts as 24 hours, as in Temporal without
// a reference date. Throws a RangeError on years, months, or weeks, and on more seconds
// than a ProtoJSON duration holds.
export function checkDuration(d: Temporal.Duration): bigint {
  if (d.years !== 0 || d.months !== 0 || d.weeks !== 0) {
    throw new RangeError(
      `Duration ${d.toString()} has years, months, or weeks, which a JSON duration cannot hold`
    );
  }
  const nanos =
    (((BigInt(d.days) * 24n + BigInt(d.hours)) * 60n + BigInt(d.minutes)) *
      60n +
      BigInt(d.seconds)) *
      1_000_000_000n +
    BigInt(d.milliseconds) * 1_000_000n +
    BigInt(d.microseconds) * 1_000n +
    BigInt(d.nanoseconds);
  if ((nanos < 0n ? -nanos : nanos) / 1_000_000_000n > 315_576_000_000n) {
    throw new RangeError(
      `Duration ${d.toString()} is longer than the 315576000000 seconds of a JSON duration`
    );
  }
  return nanos;
}

// Writes a duration as ProtoJSON does: its total seconds, with 0, 3, 6, or 9 fractional
// digits.
function durationToWire(d: Temporal.Duration): string {
  const nanos = checkDuration(d);
  const abs = nanos < 0n ? -nanos : nanos;
  const seconds = abs / 1_000_000_000n;
  const fraction = (abs % 1_000_000_000n).toString().padStart(9, '0');
  let text = seconds.toString();
  if (fraction !== '000000000') {
    text +=
      '.' +
      fraction.slice(
        0,
        fraction.endsWith('000000') ? 3 : fraction.endsWith('000') ? 6 : 9
      );
  }
  return (nanos < 0n ? '-' : '') + text + 's';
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

/** Converts CreateAccountFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateAccountFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateAccountFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalCreateAccountFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateAccountFederationPolicyRequest =>
    unmarshalCreateAccountFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts CreateServicePrincipalFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateServicePrincipalFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateServicePrincipalFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalCreateServicePrincipalFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateServicePrincipalFederationPolicyRequest =>
    unmarshalCreateServicePrincipalFederationPolicyRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateServicePrincipalSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateServicePrincipalSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateServicePrincipalSecretRequest): string =>
    jsonBigint.stringify(
      marshalCreateServicePrincipalSecretRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateServicePrincipalSecretRequest =>
    unmarshalCreateServicePrincipalSecretRequestSchema.parse(parseJson(json)),
};

/** Converts CreateServicePrincipalSecretResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateServicePrincipalSecretResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateServicePrincipalSecretResponse): string =>
    jsonBigint.stringify(
      marshalCreateServicePrincipalSecretResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateServicePrincipalSecretResponse =>
    unmarshalCreateServicePrincipalSecretResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteAccountFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteAccountFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteAccountFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteAccountFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteAccountFederationPolicyRequest =>
    unmarshalDeleteAccountFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteServicePrincipalFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteServicePrincipalFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteServicePrincipalFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalDeleteServicePrincipalFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteServicePrincipalFederationPolicyRequest =>
    unmarshalDeleteServicePrincipalFederationPolicyRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteServicePrincipalSecretRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteServicePrincipalSecretRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteServicePrincipalSecretRequest): string =>
    jsonBigint.stringify(
      marshalDeleteServicePrincipalSecretRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteServicePrincipalSecretRequest =>
    unmarshalDeleteServicePrincipalSecretRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteServicePrincipalSecretResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteServicePrincipalSecretResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteServicePrincipalSecretResponse): string =>
    jsonBigint.stringify(
      marshalDeleteServicePrincipalSecretResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteServicePrincipalSecretResponse =>
    unmarshalDeleteServicePrincipalSecretResponseSchema.parse(parseJson(json)),
};

/** Converts FederationPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FederationPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: FederationPolicy): string =>
    jsonBigint.stringify(marshalFederationPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FederationPolicy =>
    unmarshalFederationPolicySchema.parse(parseJson(json)),
};

/** Converts GetAccountFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAccountFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAccountFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalGetAccountFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAccountFederationPolicyRequest =>
    unmarshalGetAccountFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts GetServicePrincipalFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetServicePrincipalFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetServicePrincipalFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalGetServicePrincipalFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetServicePrincipalFederationPolicyRequest =>
    unmarshalGetServicePrincipalFederationPolicyRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListAccountFederationPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAccountFederationPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAccountFederationPoliciesRequest): string =>
    jsonBigint.stringify(
      marshalListAccountFederationPoliciesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAccountFederationPoliciesRequest =>
    unmarshalListAccountFederationPoliciesRequestSchema.parse(parseJson(json)),
};

/** Converts ListFederationPoliciesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFederationPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFederationPoliciesResponse): string =>
    jsonBigint.stringify(
      marshalListFederationPoliciesResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFederationPoliciesResponse =>
    unmarshalListFederationPoliciesResponseSchema.parse(parseJson(json)),
};

/** Converts ListServicePrincipalFederationPoliciesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServicePrincipalFederationPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServicePrincipalFederationPoliciesRequest): string =>
    jsonBigint.stringify(
      marshalListServicePrincipalFederationPoliciesRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServicePrincipalFederationPoliciesRequest =>
    unmarshalListServicePrincipalFederationPoliciesRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListServicePrincipalSecretsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServicePrincipalSecretsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServicePrincipalSecretsRequest): string =>
    jsonBigint.stringify(
      marshalListServicePrincipalSecretsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServicePrincipalSecretsRequest =>
    unmarshalListServicePrincipalSecretsRequestSchema.parse(parseJson(json)),
};

/** Converts ListServicePrincipalSecretsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListServicePrincipalSecretsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListServicePrincipalSecretsResponse): string =>
    jsonBigint.stringify(
      marshalListServicePrincipalSecretsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListServicePrincipalSecretsResponse =>
    unmarshalListServicePrincipalSecretsResponseSchema.parse(parseJson(json)),
};

/** Converts OidcFederationPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const OidcFederationPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: OidcFederationPolicy): string =>
    jsonBigint.stringify(marshalOidcFederationPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): OidcFederationPolicy =>
    unmarshalOidcFederationPolicySchema.parse(parseJson(json)),
};

/** Converts ServicePrincipalSecret messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ServicePrincipalSecret = {
  /** Returns the JSON of the message. */
  toJson: (message: ServicePrincipalSecret): string =>
    jsonBigint.stringify(marshalServicePrincipalSecretSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ServicePrincipalSecret =>
    unmarshalServicePrincipalSecretSchema.parse(parseJson(json)),
};

/** Converts UpdateAccountFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateAccountFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateAccountFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalUpdateAccountFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateAccountFederationPolicyRequest =>
    unmarshalUpdateAccountFederationPolicyRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateServicePrincipalFederationPolicyRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateServicePrincipalFederationPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateServicePrincipalFederationPolicyRequest): string =>
    jsonBigint.stringify(
      marshalUpdateServicePrincipalFederationPolicyRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateServicePrincipalFederationPolicyRequest =>
    unmarshalUpdateServicePrincipalFederationPolicyRequestSchema.parse(
      parseJson(json)
    ),
};
