// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {Temporal} from '@js-temporal/polyfill';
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

/** The type of token request. As of now, only `AZURE_ACTIVE_DIRECTORY_TOKEN` is supported. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ExchangeTokenType = {
  /** Azure Active Directory token */
  AZURE_ACTIVE_DIRECTORY_TOKEN: 'AZURE_ACTIVE_DIRECTORY_TOKEN',
  /** Exchange for an Azure Active Directory token for Arclight Single-tenant */
  ARCLIGHT_AZURE_EXCHANGE_TOKEN: 'ARCLIGHT_AZURE_EXCHANGE_TOKEN',
  /** Exchange for an Azure Active Directory token and user delegation key for Arclight Single tenant */
  ARCLIGHT_AZURE_EXCHANGE_TOKEN_WITH_USER_DELEGATION_KEY:
    'ARCLIGHT_AZURE_EXCHANGE_TOKEN_WITH_USER_DELEGATION_KEY',
  /** Deprecated: Use ARCLIGHT_AZURE_EXCHANGE_TOKEN */
  ARCLIGHT_MULTI_TENANT_AZURE_EXCHANGE_TOKEN:
    'ARCLIGHT_MULTI_TENANT_AZURE_EXCHANGE_TOKEN',
  /** Deprecated: Use ARCLIGHT_AZURE_EXCHANGE_TOKEN_WITH_USER_DELEGATION_KEY */
  ARCLIGHT_MULTI_TENANT_AZURE_EXCHANGE_TOKEN_WITH_USER_DELEGATION_KEY:
    'ARCLIGHT_MULTI_TENANT_AZURE_EXCHANGE_TOKEN_WITH_USER_DELEGATION_KEY',
} as const;
export type ExchangeTokenType =
  | (typeof ExchangeTokenType)[keyof typeof ExchangeTokenType]
  | (string & {});

export interface CreateCustomOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /**
   * OAuth redirect URLs for the application. Each URL must use https, except loopback URLs
   * (localhost, 127.0.0.1 or ::1), which may use http. At most 100 URLs of at most 256 characters each.
   */
  redirectUrls?: string[] | undefined;
  /** Name of the custom OAuth app */
  name?: string | undefined;
  /**
   * Whether to create a confidential client that authenticates with a client secret.
   * Public clients receive no client secret.
   */
  confidential?: boolean | undefined;
  /**
   * Lifetimes of the tokens issued to the application. If omitted, access tokens are valid for 60 minutes
   * and refresh tokens for 7 days (10080 minutes). If set, both TTL fields are required.
   */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
  /**
   * OAuth scopes granted to the application. At least one scope is required.
   * Supported scopes: all-apis, sql, offline_access, openid, profile, email, and the fine-grained API
   * scopes listed at https://docs.databricks.com/api/account/scopes.
   */
  scopes?: string[] | undefined;
  /**
   * Scopes that will need to be consented by end user to mint the access token. If the user does
   * not authorize the access token will not be minted.
   * Must be a subset of scopes.
   */
  userAuthorizedScopes?: string[] | undefined;
}

export interface CreatePublishedOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /**
   * ID of the published OAuth app to enable, as returned in app_id by the list of published OAuth apps.
   * The short legacy IDs of the original published apps, such as power-bi and tableau-desktop, are also
   * accepted. The request fails if the app is already enabled for the account.
   */
  appId?: string | undefined;
  /**
   * Lifetimes of the tokens issued to the app. If omitted, the app's default token lifetimes apply.
   * If set, both TTL fields are required.
   */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
}

export interface CreatePublishedOAuthAppIntegrationResponse {
  /** ID of the published OAuth app integration. */
  integrationId?: string | undefined;
}

/** Partition by workspace or account */
export interface CredentialPartitionId {
  /** The ID of the workspace. */
  workspaceId?: bigint | undefined;
}

export interface CustomOAuthAppIntegration {
  /** ID of this custom app */
  integrationId?: string | undefined;
  /** OAuth client ID that the application uses as client_id in the OAuth flow. */
  clientId?: string | undefined;
  /** OAuth redirect URLs the application is allowed to use in the authorization flow. */
  redirectUrls?: string[] | undefined;
  /** The display name of the custom OAuth app */
  name?: string | undefined;
  /**
   * Whether the application is a confidential client that authenticates with a client secret.
   * Public clients have no client secret.
   */
  confidential?: boolean | undefined;
  /** Lifetimes of the access and refresh tokens issued to the application. */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
  /** OAuth scopes the application is allowed to request. */
  scopes?: string[] | undefined;
  /** ID of the user who created the integration. */
  createdBy?: bigint | undefined;
  /** Time the integration was created, as an ISO 8601 timestamp. */
  createTime?: string | undefined;
  /**
   * Username of the user who created the integration. Only returned by the list method when
   * include_creator_username is true.
   */
  creatorUsername?: string | undefined;
  /**
   * Scopes that will need to be consented by end user to mint the access token. If the user does
   * not authorize the access token will not be minted.
   * Must be a subset of scopes.
   */
  userAuthorizedScopes?: string[] | undefined;
  /** The principal id of the service principal associated with this OAuth app. */
  principalId?: bigint | undefined;
}

export interface CustomOAuthAppIntegrationSecret {
  /** Unique integration id for the custom OAuth app */
  integrationId?: string | undefined;
  /** OAuth client ID generated by <Databricks>. */
  clientId?: string | undefined;
  /**
   * OAuth client secret generated by <Databricks> for confidential apps; empty for public apps.
   * It is only returned in this response and cannot be retrieved later, so store it securely.
   */
  clientSecret?: string | undefined;
  /** The principal id of the service principal associated with this OAuth app. */
  principalId?: bigint | undefined;
  /**
   * The expiration time of the client secret.
   * If not present, the secret does not expire.
   */
  clientSecretExpireTime?: Temporal.Instant | undefined;
}

export interface DeleteCustomOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /** ID of the custom OAuth app integration to delete. */
  integrationId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteCustomOAuthAppIntegrationResponse {}

export interface DeletePublishedOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /** ID of the published OAuth app integration to delete. */
  integrationId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePublishedOAuthAppIntegrationResponse {}

/** The exchange token is the result of the token exchange with the IdP */
export interface ExchangeToken {
  /** The type of this exchange token */
  tokenType?: ExchangeTokenType | undefined;
  /** The requested token. */
  credential?: string | undefined;
  /** The scopes of access granted in the token. */
  scopes?: string[] | undefined;
  /** The end-of-life timestamp of the token. The value is in milliseconds since the Unix epoch. */
  credentialEolTime?: bigint | undefined;
  /** User ID of the user that owns this token. */
  ownerId?: bigint | undefined;
}

/** Exchange a token with the IdP */
export interface ExchangeTokenExchangeRequest {
  /** The partition of Credentials store */
  partitionId: CredentialPartitionId;
  /** A list of token types being requested */
  tokenType?: ExchangeTokenType[] | undefined;
  /** Array of scopes for the token request. */
  scopes?: string[] | undefined;
}

/** Exhanged tokens were successfully returned. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export interface ExchangeTokenExchangeRequest_Response {
  values?: ExchangeToken[] | undefined;
}

export interface GetCustomOAuthAppIntegrationRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** The OAuth app integration ID. */
  integrationId?: string | undefined;
}

export interface GetPublishedOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /** ID of the published OAuth app integration. */
  integrationId?: string | undefined;
}

export interface ListCustomOAuthAppIntegrationsRequest {
  accountId?: string | undefined;
  /** Token from the next_page_token field of a previous response. Omit it to request the first page. */
  pageToken?: string | undefined;
  /** Maximum number of integrations to return in one page, at most 1000. */
  pageSize?: number | undefined;
  /** When true, each returned integration includes creator_username. */
  includeCreatorUsername?: boolean | undefined;
}

export interface ListCustomOAuthAppIntegrationsResponse {
  /** List of Custom OAuth App Integrations defined for the account. */
  apps?: CustomOAuthAppIntegration[] | undefined;
  /** Token for the next page of results. If not present, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface ListPublishedOAuthAppIntegrationsRequest {
  accountId?: string | undefined;
  /** Token from the next_page_token field of a previous response. Omit it to request the first page. */
  pageToken?: string | undefined;
  /** Maximum number of integrations to return in one page, at most 1000. */
  pageSize?: number | undefined;
}

export interface ListPublishedOAuthAppIntegrationsResponse {
  /** List of Published OAuth App Integrations defined for the account. */
  apps?: PublishedOAuthAppIntegration[] | undefined;
  /** Token for the next page of results. If not present, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface ListPublishedOAuthAppsRequest {
  /** The account ID. */
  accountId?: string | undefined;
  /** A token that can be used to get the next page of results. */
  pageToken?: string | undefined;
  /** The max number of OAuth published apps to return in one page. */
  pageSize?: number | undefined;
}

export interface ListPublishedOAuthAppsResponse {
  /** List of Published OAuth Apps. */
  apps?: PublishedOAuthApp[] | undefined;
  /** A token that can be used to get the next page of results. If not present, there are no more results to show. */
  nextPageToken?: string | undefined;
}

export interface PublishedOAuthApp {
  /** Unique ID of the published OAuth app. */
  appId?: string | undefined;
  /** Client ID of the published OAuth app. The app sends it as client_id in the OAuth flow. */
  clientId?: string | undefined;
  /** The display name of the published OAuth app. */
  name?: string | undefined;
  /** Description of the published OAuth app. */
  description?: string | undefined;
  /** Whether the published OAuth app is a confidential client. It is always false for published OAuth apps. */
  isConfidentialClient?: boolean | undefined;
  /** Redirect URLs of the published OAuth app. */
  redirectUrls?: string[] | undefined;
  /** Required scopes for the published OAuth app. */
  scopes?: string[] | undefined;
}

/**
 * A published OAuth app integration enables an OAuth app published by <Databricks>, such as Power BI
 * or Tableau Desktop, for the account. <Databricks> manages the app's client ID, redirect URLs and
 * scopes; the integration only sets the lifetimes of the tokens issued to the app. To register your
 * own application, use a custom OAuth app integration instead. See
 * https://docs.databricks.com/aws/en/integrations/enable-disable-oauth.
 */
export interface PublishedOAuthAppIntegration {
  /** ID of the published OAuth app, as returned in app_id by the list of published OAuth apps. */
  appId?: string | undefined;
  /** ID of the published OAuth app integration in the account. */
  integrationId?: string | undefined;
  /** Display name of the published OAuth app. */
  name?: string | undefined;
  /** Lifetimes of the access and refresh tokens issued to the app. */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
  /** ID of the user who created the integration. */
  createdBy?: bigint | undefined;
  /** Time the integration was created, as an ISO 8601 timestamp. */
  createTime?: string | undefined;
}

export interface TokenAccessPolicy {
  /** Lifetime of access tokens, in minutes. */
  accessTokenTtlInMinutes?: number | undefined;
  /**
   * Lifetime of refresh tokens, in minutes. Must not be shorter than access_token_ttl_in_minutes.
   * When single-use refresh tokens are enabled, this represents the TTL of an individual refresh token.
   * If the refresh token is used before it expires, a new one is issued with a renewed individual TTL.
   */
  refreshTokenTtlInMinutes?: number | undefined;
  /**
   * Whether to enable single-use refresh tokens (refresh token rotation).
   * If this feature is enabled, upon successfully getting a new access token using a refresh token, <Databricks> will
   * issue a new refresh token along with the access token in the response and invalidate the old refresh token.
   * The client should use the new refresh token to get access tokens in future requests.
   */
  enableSingleUseRefreshTokens?: boolean | undefined;
  /**
   * Absolute OAuth session TTL in minutes. Can only be set when enable_single_use_refresh_tokens is true, and must
   * be at least refresh_token_ttl_in_minutes and at most 525600 (one year).
   * This is the absolute TTL of all refresh tokens issued in one OAuth session. When a new refresh token is issued
   * during refresh token rotation, it will inherit the same absolute TTL as the old refresh token.
   * In other words, this represents the maximum amount of time a user can stay logged in without re-authenticating.
   */
  absoluteSessionLifetimeInMinutes?: number | undefined;
}

export interface UpdateCustomOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /** ID of the custom OAuth app integration to update. */
  integrationId?: string | undefined;
  /** New OAuth redirect URLs for the application. Replaces the existing list; same constraints as on create. */
  redirectUrls?: string[] | undefined;
  /**
   * New token lifetimes for the application. Both TTL fields are required when the policy is set;
   * the single-use refresh token settings keep their current values when omitted.
   */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
  /**
   * List of OAuth scopes to be updated in the custom OAuth app integration, similar to redirect URIs this will fully
   * replace the existing values instead of appending
   */
  scopes?: string[] | undefined;
  /**
   * Scopes that will need to be consented by end user to mint the access token. If the user does
   * not authorize the access token will not be minted.
   * Must be a subset of scopes.
   */
  userAuthorizedScopes?: string[] | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateCustomOAuthAppIntegrationResponse {}

export interface UpdatePublishedOAuthAppIntegrationRequest {
  accountId?: string | undefined;
  /** ID of the published OAuth app integration to update. */
  integrationId?: string | undefined;
  /**
   * New token lifetimes for the app. Both TTL fields are required when the policy is set; the
   * single-use refresh token settings keep their current values when omitted. If the policy is
   * omitted, the integration is left unchanged.
   */
  tokenAccessPolicy?: TokenAccessPolicy | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdatePublishedOAuthAppIntegrationResponse {}

export const unmarshalCreateCustomOAuthAppIntegrationRequestSchema: z.ZodType<CreateCustomOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      redirect_urls: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      confidential: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      user_authorized_scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      redirectUrls: d.redirect_urls,
      name: d.name,
      confidential: d.confidential,
      tokenAccessPolicy: d.token_access_policy,
      scopes: d.scopes,
      userAuthorizedScopes: d.user_authorized_scopes,
    }));

export const unmarshalCreatePublishedOAuthAppIntegrationRequestSchema: z.ZodType<CreatePublishedOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      app_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      appId: d.app_id,
      tokenAccessPolicy: d.token_access_policy,
    }));

export const unmarshalCreatePublishedOAuthAppIntegrationResponseSchema: z.ZodType<CreatePublishedOAuthAppIntegrationResponse> =
  z
    .object({
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      integrationId: d.integration_id,
    }));

export const unmarshalCredentialPartitionIdSchema: z.ZodType<CredentialPartitionId> =
  z
    .object({
      workspaceId: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      workspaceId: d.workspaceId,
    }));

export const unmarshalCustomOAuthAppIntegrationSchema: z.ZodType<CustomOAuthAppIntegration> =
  z
    .object({
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      redirect_urls: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      confidential: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      creator_username: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      user_authorized_scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      integrationId: d.integration_id,
      clientId: d.client_id,
      redirectUrls: d.redirect_urls,
      name: d.name,
      confidential: d.confidential,
      tokenAccessPolicy: d.token_access_policy,
      scopes: d.scopes,
      createdBy: d.created_by,
      createTime: d.create_time,
      creatorUsername: d.creator_username,
      userAuthorizedScopes: d.user_authorized_scopes,
      principalId: d.principal_id,
    }));

export const unmarshalCustomOAuthAppIntegrationSecretSchema: z.ZodType<CustomOAuthAppIntegrationSecret> =
  z
    .object({
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      client_secret: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      principal_id: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      client_secret_expire_time: z
        .string()
        .transform(s => Temporal.Instant.from(s))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      integrationId: d.integration_id,
      clientId: d.client_id,
      clientSecret: d.client_secret,
      principalId: d.principal_id,
      clientSecretExpireTime: d.client_secret_expire_time,
    }));

export const unmarshalDeleteCustomOAuthAppIntegrationRequestSchema: z.ZodType<DeleteCustomOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
    }));

export const unmarshalDeleteCustomOAuthAppIntegrationResponseSchema: z.ZodType<DeleteCustomOAuthAppIntegrationResponse> =
  z.object({});

export const unmarshalDeletePublishedOAuthAppIntegrationRequestSchema: z.ZodType<DeletePublishedOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
    }));

export const unmarshalDeletePublishedOAuthAppIntegrationResponseSchema: z.ZodType<DeletePublishedOAuthAppIntegrationResponse> =
  z.object({});

export const unmarshalExchangeTokenSchema: z.ZodType<ExchangeToken> = z
  .object({
    tokenType: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    credential: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    credentialEolTime: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    ownerId: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tokenType: d.tokenType,
    credential: d.credential,
    scopes: d.scopes,
    credentialEolTime: d.credentialEolTime,
    ownerId: d.ownerId,
  }));

export const unmarshalExchangeTokenExchangeRequestSchema: z.ZodType<ExchangeTokenExchangeRequest> =
  z
    .object({
      partitionId: z.lazy(() => unmarshalCredentialPartitionIdSchema),
      tokenType: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      partitionId: d.partitionId,
      tokenType: d.tokenType,
      scopes: d.scopes,
    }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const unmarshalExchangeTokenExchangeRequest_ResponseSchema: z.ZodType<ExchangeTokenExchangeRequest_Response> =
  z
    .object({
      values: z
        .array(z.lazy(() => unmarshalExchangeTokenSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      values: d.values,
    }));

export const unmarshalGetCustomOAuthAppIntegrationRequestSchema: z.ZodType<GetCustomOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
    }));

export const unmarshalGetPublishedOAuthAppIntegrationRequestSchema: z.ZodType<GetPublishedOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
    }));

export const unmarshalListCustomOAuthAppIntegrationsRequestSchema: z.ZodType<ListCustomOAuthAppIntegrationsRequest> =
  z
    .object({
      account_id: z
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
      include_creator_username: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
      includeCreatorUsername: d.include_creator_username,
    }));

export const unmarshalListCustomOAuthAppIntegrationsResponseSchema: z.ZodType<ListCustomOAuthAppIntegrationsResponse> =
  z
    .object({
      apps: z
        .array(z.lazy(() => unmarshalCustomOAuthAppIntegrationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      apps: d.apps,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPublishedOAuthAppIntegrationsRequestSchema: z.ZodType<ListPublishedOAuthAppIntegrationsRequest> =
  z
    .object({
      account_id: z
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListPublishedOAuthAppIntegrationsResponseSchema: z.ZodType<ListPublishedOAuthAppIntegrationsResponse> =
  z
    .object({
      apps: z
        .array(z.lazy(() => unmarshalPublishedOAuthAppIntegrationSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      apps: d.apps,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPublishedOAuthAppsRequestSchema: z.ZodType<ListPublishedOAuthAppsRequest> =
  z
    .object({
      account_id: z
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListPublishedOAuthAppsResponseSchema: z.ZodType<ListPublishedOAuthAppsResponse> =
  z
    .object({
      apps: z
        .array(z.lazy(() => unmarshalPublishedOAuthAppSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      apps: d.apps,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalPublishedOAuthAppSchema: z.ZodType<PublishedOAuthApp> = z
  .object({
    app_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    client_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_confidential_client: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    redirect_urls: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    scopes: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    appId: d.app_id,
    clientId: d.client_id,
    name: d.name,
    description: d.description,
    isConfidentialClient: d.is_confidential_client,
    redirectUrls: d.redirect_urls,
    scopes: d.scopes,
  }));

export const unmarshalPublishedOAuthAppIntegrationSchema: z.ZodType<PublishedOAuthAppIntegration> =
  z
    .object({
      app_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      created_by: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      create_time: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      appId: d.app_id,
      integrationId: d.integration_id,
      name: d.name,
      tokenAccessPolicy: d.token_access_policy,
      createdBy: d.created_by,
      createTime: d.create_time,
    }));

export const unmarshalTokenAccessPolicySchema: z.ZodType<TokenAccessPolicy> = z
  .object({
    access_token_ttl_in_minutes: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    refresh_token_ttl_in_minutes: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    enable_single_use_refresh_tokens: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    absolute_session_lifetime_in_minutes: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    accessTokenTtlInMinutes: d.access_token_ttl_in_minutes,
    refreshTokenTtlInMinutes: d.refresh_token_ttl_in_minutes,
    enableSingleUseRefreshTokens: d.enable_single_use_refresh_tokens,
    absoluteSessionLifetimeInMinutes: d.absolute_session_lifetime_in_minutes,
  }));

export const unmarshalUpdateCustomOAuthAppIntegrationRequestSchema: z.ZodType<UpdateCustomOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      redirect_urls: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
      scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      user_authorized_scopes: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
      redirectUrls: d.redirect_urls,
      tokenAccessPolicy: d.token_access_policy,
      scopes: d.scopes,
      userAuthorizedScopes: d.user_authorized_scopes,
    }));

export const unmarshalUpdateCustomOAuthAppIntegrationResponseSchema: z.ZodType<UpdateCustomOAuthAppIntegrationResponse> =
  z.object({});

export const unmarshalUpdatePublishedOAuthAppIntegrationRequestSchema: z.ZodType<UpdatePublishedOAuthAppIntegrationRequest> =
  z
    .object({
      account_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      integration_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      token_access_policy: z
        .lazy(() => unmarshalTokenAccessPolicySchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      accountId: d.account_id,
      integrationId: d.integration_id,
      tokenAccessPolicy: d.token_access_policy,
    }));

export const unmarshalUpdatePublishedOAuthAppIntegrationResponseSchema: z.ZodType<UpdatePublishedOAuthAppIntegrationResponse> =
  z.object({});

export const marshalCreateCustomOAuthAppIntegrationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    redirectUrls: z.array(z.string()).optional(),
    name: z.string().optional(),
    confidential: z.boolean().optional(),
    tokenAccessPolicy: z.lazy(() => marshalTokenAccessPolicySchema).optional(),
    scopes: z.array(z.string()).optional(),
    userAuthorizedScopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    redirect_urls: d.redirectUrls,
    name: d.name,
    confidential: d.confidential,
    token_access_policy: d.tokenAccessPolicy,
    scopes: d.scopes,
    user_authorized_scopes: d.userAuthorizedScopes,
  }));

export const marshalCreatePublishedOAuthAppIntegrationRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      appId: z.string().optional(),
      tokenAccessPolicy: z
        .lazy(() => marshalTokenAccessPolicySchema)
        .optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      app_id: d.appId,
      token_access_policy: d.tokenAccessPolicy,
    }));

export const marshalCreatePublishedOAuthAppIntegrationResponseSchema: z.ZodType =
  z
    .object({
      integrationId: z.string().optional(),
    })
    .transform(d => ({
      integration_id: d.integrationId,
    }));

export const marshalCredentialPartitionIdSchema: z.ZodType = z
  .object({
    workspaceId: z.bigint().optional(),
  })
  .transform(d => ({
    workspaceId: d.workspaceId,
  }));

export const marshalCustomOAuthAppIntegrationSchema: z.ZodType = z
  .object({
    integrationId: z.string().optional(),
    clientId: z.string().optional(),
    redirectUrls: z.array(z.string()).optional(),
    name: z.string().optional(),
    confidential: z.boolean().optional(),
    tokenAccessPolicy: z.lazy(() => marshalTokenAccessPolicySchema).optional(),
    scopes: z.array(z.string()).optional(),
    createdBy: z.bigint().optional(),
    createTime: z.string().optional(),
    creatorUsername: z.string().optional(),
    userAuthorizedScopes: z.array(z.string()).optional(),
    principalId: z.bigint().optional(),
  })
  .transform(d => ({
    integration_id: d.integrationId,
    client_id: d.clientId,
    redirect_urls: d.redirectUrls,
    name: d.name,
    confidential: d.confidential,
    token_access_policy: d.tokenAccessPolicy,
    scopes: d.scopes,
    created_by: d.createdBy,
    create_time: d.createTime,
    creator_username: d.creatorUsername,
    user_authorized_scopes: d.userAuthorizedScopes,
    principal_id: d.principalId,
  }));

export const marshalCustomOAuthAppIntegrationSecretSchema: z.ZodType = z
  .object({
    integrationId: z.string().optional(),
    clientId: z.string().optional(),
    clientSecret: z.string().optional(),
    principalId: z.bigint().optional(),
    clientSecretExpireTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    integration_id: d.integrationId,
    client_id: d.clientId,
    client_secret: d.clientSecret,
    principal_id: d.principalId,
    client_secret_expire_time: d.clientSecretExpireTime,
  }));

export const marshalDeleteCustomOAuthAppIntegrationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    integrationId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    integration_id: d.integrationId,
  }));

export const marshalDeleteCustomOAuthAppIntegrationResponseSchema: z.ZodType =
  z.object({});

export const marshalDeletePublishedOAuthAppIntegrationRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      integrationId: z.string().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      integration_id: d.integrationId,
    }));

export const marshalDeletePublishedOAuthAppIntegrationResponseSchema: z.ZodType =
  z.object({});

export const marshalExchangeTokenSchema: z.ZodType = z
  .object({
    tokenType: z.string().optional(),
    credential: z.string().optional(),
    scopes: z.array(z.string()).optional(),
    credentialEolTime: z.bigint().optional(),
    ownerId: z.bigint().optional(),
  })
  .transform(d => ({
    tokenType: d.tokenType,
    credential: d.credential,
    scopes: d.scopes,
    credentialEolTime: d.credentialEolTime,
    ownerId: d.ownerId,
  }));

export const marshalExchangeTokenExchangeRequestSchema: z.ZodType = z
  .object({
    partitionId: z.lazy(() => marshalCredentialPartitionIdSchema),
    tokenType: z.array(z.string()).optional(),
    scopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    partitionId: d.partitionId,
    tokenType: d.tokenType,
    scopes: d.scopes,
  }));

// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested message name.
export const marshalExchangeTokenExchangeRequest_ResponseSchema: z.ZodType = z
  .object({
    values: z.array(z.lazy(() => marshalExchangeTokenSchema)).optional(),
  })
  .transform(d => ({
    values: d.values,
  }));

export const marshalGetCustomOAuthAppIntegrationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    integrationId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    integration_id: d.integrationId,
  }));

export const marshalGetPublishedOAuthAppIntegrationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    integrationId: z.string().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    integration_id: d.integrationId,
  }));

export const marshalListCustomOAuthAppIntegrationsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
    includeCreatorUsername: z.boolean().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    page_token: d.pageToken,
    page_size: d.pageSize,
    include_creator_username: d.includeCreatorUsername,
  }));

export const marshalListCustomOAuthAppIntegrationsResponseSchema: z.ZodType = z
  .object({
    apps: z
      .array(z.lazy(() => marshalCustomOAuthAppIntegrationSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    apps: d.apps,
    next_page_token: d.nextPageToken,
  }));

export const marshalListPublishedOAuthAppIntegrationsRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      pageToken: z.string().optional(),
      pageSize: z.number().int().optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      page_token: d.pageToken,
      page_size: d.pageSize,
    }));

export const marshalListPublishedOAuthAppIntegrationsResponseSchema: z.ZodType =
  z
    .object({
      apps: z
        .array(z.lazy(() => marshalPublishedOAuthAppIntegrationSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      apps: d.apps,
      next_page_token: d.nextPageToken,
    }));

export const marshalListPublishedOAuthAppsRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListPublishedOAuthAppsResponseSchema: z.ZodType = z
  .object({
    apps: z.array(z.lazy(() => marshalPublishedOAuthAppSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    apps: d.apps,
    next_page_token: d.nextPageToken,
  }));

export const marshalPublishedOAuthAppSchema: z.ZodType = z
  .object({
    appId: z.string().optional(),
    clientId: z.string().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    isConfidentialClient: z.boolean().optional(),
    redirectUrls: z.array(z.string()).optional(),
    scopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    app_id: d.appId,
    client_id: d.clientId,
    name: d.name,
    description: d.description,
    is_confidential_client: d.isConfidentialClient,
    redirect_urls: d.redirectUrls,
    scopes: d.scopes,
  }));

export const marshalPublishedOAuthAppIntegrationSchema: z.ZodType = z
  .object({
    appId: z.string().optional(),
    integrationId: z.string().optional(),
    name: z.string().optional(),
    tokenAccessPolicy: z.lazy(() => marshalTokenAccessPolicySchema).optional(),
    createdBy: z.bigint().optional(),
    createTime: z.string().optional(),
  })
  .transform(d => ({
    app_id: d.appId,
    integration_id: d.integrationId,
    name: d.name,
    token_access_policy: d.tokenAccessPolicy,
    created_by: d.createdBy,
    create_time: d.createTime,
  }));

export const marshalTokenAccessPolicySchema: z.ZodType = z
  .object({
    accessTokenTtlInMinutes: z.number().int().optional(),
    refreshTokenTtlInMinutes: z.number().int().optional(),
    enableSingleUseRefreshTokens: z.boolean().optional(),
    absoluteSessionLifetimeInMinutes: z.number().int().optional(),
  })
  .transform(d => ({
    access_token_ttl_in_minutes: d.accessTokenTtlInMinutes,
    refresh_token_ttl_in_minutes: d.refreshTokenTtlInMinutes,
    enable_single_use_refresh_tokens: d.enableSingleUseRefreshTokens,
    absolute_session_lifetime_in_minutes: d.absoluteSessionLifetimeInMinutes,
  }));

export const marshalUpdateCustomOAuthAppIntegrationRequestSchema: z.ZodType = z
  .object({
    accountId: z.string().optional(),
    integrationId: z.string().optional(),
    redirectUrls: z.array(z.string()).optional(),
    tokenAccessPolicy: z.lazy(() => marshalTokenAccessPolicySchema).optional(),
    scopes: z.array(z.string()).optional(),
    userAuthorizedScopes: z.array(z.string()).optional(),
  })
  .transform(d => ({
    account_id: d.accountId,
    integration_id: d.integrationId,
    redirect_urls: d.redirectUrls,
    token_access_policy: d.tokenAccessPolicy,
    scopes: d.scopes,
    user_authorized_scopes: d.userAuthorizedScopes,
  }));

export const marshalUpdateCustomOAuthAppIntegrationResponseSchema: z.ZodType =
  z.object({});

export const marshalUpdatePublishedOAuthAppIntegrationRequestSchema: z.ZodType =
  z
    .object({
      accountId: z.string().optional(),
      integrationId: z.string().optional(),
      tokenAccessPolicy: z
        .lazy(() => marshalTokenAccessPolicySchema)
        .optional(),
    })
    .transform(d => ({
      account_id: d.accountId,
      integration_id: d.integrationId,
      token_access_policy: d.tokenAccessPolicy,
    }));

export const marshalUpdatePublishedOAuthAppIntegrationResponseSchema: z.ZodType =
  z.object({});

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

/** Converts CreateCustomOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateCustomOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateCustomOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalCreateCustomOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateCustomOAuthAppIntegrationRequest =>
    unmarshalCreateCustomOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreatePublishedOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePublishedOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePublishedOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalCreatePublishedOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePublishedOAuthAppIntegrationRequest =>
    unmarshalCreatePublishedOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreatePublishedOAuthAppIntegrationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePublishedOAuthAppIntegrationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePublishedOAuthAppIntegrationResponse): string =>
    jsonBigint.stringify(
      marshalCreatePublishedOAuthAppIntegrationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePublishedOAuthAppIntegrationResponse =>
    unmarshalCreatePublishedOAuthAppIntegrationResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts CredentialPartitionId messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CredentialPartitionId = {
  /** Returns the JSON of the message. */
  toJson: (message: CredentialPartitionId): string =>
    jsonBigint.stringify(marshalCredentialPartitionIdSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CredentialPartitionId =>
    unmarshalCredentialPartitionIdSchema.parse(parseJson(json)),
};

/** Converts CustomOAuthAppIntegration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomOAuthAppIntegration = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomOAuthAppIntegration): string =>
    jsonBigint.stringify(marshalCustomOAuthAppIntegrationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomOAuthAppIntegration =>
    unmarshalCustomOAuthAppIntegrationSchema.parse(parseJson(json)),
};

/** Converts CustomOAuthAppIntegrationSecret messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CustomOAuthAppIntegrationSecret = {
  /** Returns the JSON of the message. */
  toJson: (message: CustomOAuthAppIntegrationSecret): string =>
    jsonBigint.stringify(
      marshalCustomOAuthAppIntegrationSecretSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CustomOAuthAppIntegrationSecret =>
    unmarshalCustomOAuthAppIntegrationSecretSchema.parse(parseJson(json)),
};

/** Converts DeleteCustomOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCustomOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCustomOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalDeleteCustomOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCustomOAuthAppIntegrationRequest =>
    unmarshalDeleteCustomOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeleteCustomOAuthAppIntegrationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteCustomOAuthAppIntegrationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteCustomOAuthAppIntegrationResponse): string =>
    jsonBigint.stringify(
      marshalDeleteCustomOAuthAppIntegrationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteCustomOAuthAppIntegrationResponse =>
    unmarshalDeleteCustomOAuthAppIntegrationResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeletePublishedOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePublishedOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePublishedOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalDeletePublishedOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePublishedOAuthAppIntegrationRequest =>
    unmarshalDeletePublishedOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts DeletePublishedOAuthAppIntegrationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePublishedOAuthAppIntegrationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePublishedOAuthAppIntegrationResponse): string =>
    jsonBigint.stringify(
      marshalDeletePublishedOAuthAppIntegrationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeletePublishedOAuthAppIntegrationResponse =>
    unmarshalDeletePublishedOAuthAppIntegrationResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ExchangeToken messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExchangeToken = {
  /** Returns the JSON of the message. */
  toJson: (message: ExchangeToken): string =>
    jsonBigint.stringify(marshalExchangeTokenSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExchangeToken =>
    unmarshalExchangeTokenSchema.parse(parseJson(json)),
};

/** Converts ExchangeTokenExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExchangeTokenExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ExchangeTokenExchangeRequest): string =>
    jsonBigint.stringify(
      marshalExchangeTokenExchangeRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExchangeTokenExchangeRequest =>
    unmarshalExchangeTokenExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts ExchangeTokenExchangeRequest_Response messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExchangeTokenExchangeRequest_Response = {
  /** Returns the JSON of the message. */
  toJson: (message: ExchangeTokenExchangeRequest_Response): string =>
    jsonBigint.stringify(
      marshalExchangeTokenExchangeRequest_ResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExchangeTokenExchangeRequest_Response =>
    unmarshalExchangeTokenExchangeRequest_ResponseSchema.parse(parseJson(json)),
};

/** Converts GetCustomOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetCustomOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetCustomOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalGetCustomOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetCustomOAuthAppIntegrationRequest =>
    unmarshalGetCustomOAuthAppIntegrationRequestSchema.parse(parseJson(json)),
};

/** Converts GetPublishedOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalGetPublishedOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedOAuthAppIntegrationRequest =>
    unmarshalGetPublishedOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListCustomOAuthAppIntegrationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomOAuthAppIntegrationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomOAuthAppIntegrationsRequest): string =>
    jsonBigint.stringify(
      marshalListCustomOAuthAppIntegrationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomOAuthAppIntegrationsRequest =>
    unmarshalListCustomOAuthAppIntegrationsRequestSchema.parse(parseJson(json)),
};

/** Converts ListCustomOAuthAppIntegrationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListCustomOAuthAppIntegrationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListCustomOAuthAppIntegrationsResponse): string =>
    jsonBigint.stringify(
      marshalListCustomOAuthAppIntegrationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListCustomOAuthAppIntegrationsResponse =>
    unmarshalListCustomOAuthAppIntegrationsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPublishedOAuthAppIntegrationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedOAuthAppIntegrationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedOAuthAppIntegrationsRequest): string =>
    jsonBigint.stringify(
      marshalListPublishedOAuthAppIntegrationsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedOAuthAppIntegrationsRequest =>
    unmarshalListPublishedOAuthAppIntegrationsRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPublishedOAuthAppIntegrationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedOAuthAppIntegrationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedOAuthAppIntegrationsResponse): string =>
    jsonBigint.stringify(
      marshalListPublishedOAuthAppIntegrationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedOAuthAppIntegrationsResponse =>
    unmarshalListPublishedOAuthAppIntegrationsResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPublishedOAuthAppsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedOAuthAppsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedOAuthAppsRequest): string =>
    jsonBigint.stringify(
      marshalListPublishedOAuthAppsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedOAuthAppsRequest =>
    unmarshalListPublishedOAuthAppsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPublishedOAuthAppsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedOAuthAppsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedOAuthAppsResponse): string =>
    jsonBigint.stringify(
      marshalListPublishedOAuthAppsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedOAuthAppsResponse =>
    unmarshalListPublishedOAuthAppsResponseSchema.parse(parseJson(json)),
};

/** Converts PublishedOAuthApp messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishedOAuthApp = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishedOAuthApp): string =>
    jsonBigint.stringify(marshalPublishedOAuthAppSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishedOAuthApp =>
    unmarshalPublishedOAuthAppSchema.parse(parseJson(json)),
};

/** Converts PublishedOAuthAppIntegration messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PublishedOAuthAppIntegration = {
  /** Returns the JSON of the message. */
  toJson: (message: PublishedOAuthAppIntegration): string =>
    jsonBigint.stringify(
      marshalPublishedOAuthAppIntegrationSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PublishedOAuthAppIntegration =>
    unmarshalPublishedOAuthAppIntegrationSchema.parse(parseJson(json)),
};

/** Converts TokenAccessPolicy messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TokenAccessPolicy = {
  /** Returns the JSON of the message. */
  toJson: (message: TokenAccessPolicy): string =>
    jsonBigint.stringify(marshalTokenAccessPolicySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TokenAccessPolicy =>
    unmarshalTokenAccessPolicySchema.parse(parseJson(json)),
};

/** Converts UpdateCustomOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCustomOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCustomOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalUpdateCustomOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCustomOAuthAppIntegrationRequest =>
    unmarshalUpdateCustomOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateCustomOAuthAppIntegrationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateCustomOAuthAppIntegrationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateCustomOAuthAppIntegrationResponse): string =>
    jsonBigint.stringify(
      marshalUpdateCustomOAuthAppIntegrationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateCustomOAuthAppIntegrationResponse =>
    unmarshalUpdateCustomOAuthAppIntegrationResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdatePublishedOAuthAppIntegrationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePublishedOAuthAppIntegrationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePublishedOAuthAppIntegrationRequest): string =>
    jsonBigint.stringify(
      marshalUpdatePublishedOAuthAppIntegrationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePublishedOAuthAppIntegrationRequest =>
    unmarshalUpdatePublishedOAuthAppIntegrationRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdatePublishedOAuthAppIntegrationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePublishedOAuthAppIntegrationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePublishedOAuthAppIntegrationResponse): string =>
    jsonBigint.stringify(
      marshalUpdatePublishedOAuthAppIntegrationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePublishedOAuthAppIntegrationResponse =>
    unmarshalUpdatePublishedOAuthAppIntegrationResponseSchema.parse(
      parseJson(json)
    ),
};
