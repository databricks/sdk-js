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
export const AssetType = {
  ASSET_TYPE_UNSPECIFIED: 'ASSET_TYPE_UNSPECIFIED',
  ASSET_TYPE_GIT_REPO: 'ASSET_TYPE_GIT_REPO',
  ASSET_TYPE_DATA_TABLE: 'ASSET_TYPE_DATA_TABLE',
  ASSET_TYPE_MODEL: 'ASSET_TYPE_MODEL',
  ASSET_TYPE_NOTEBOOK: 'ASSET_TYPE_NOTEBOOK',
  /**
   * (MP-2408): media-based assets generally involve volumes; however some volumes files (e.g. CSV) still correspond to datasets
   * as such, add a new asset type to specify media
   */
  ASSET_TYPE_MEDIA: 'ASSET_TYPE_MEDIA',
  ASSET_TYPE_PARTNER_INTEGRATION: 'ASSET_TYPE_PARTNER_INTEGRATION',
  ASSET_TYPE_APP: 'ASSET_TYPE_APP',
  ASSET_TYPE_MCP: 'ASSET_TYPE_MCP',
  /** A listing containing Unity Catalog metric views. */
  ASSET_TYPE_METRIC_VIEW: 'ASSET_TYPE_METRIC_VIEW',
  /** A listing containing Unity Catalog agent skills. */
  ASSET_TYPE_AGENT_SKILL: 'ASSET_TYPE_AGENT_SKILL',
} as const;
export type AssetType =
  | (typeof AssetType)[keyof typeof AssetType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Category = {
  ADVERTISING_AND_MARKETING: 'ADVERTISING_AND_MARKETING',
  CLIMATE_AND_ENVIRONMENT: 'CLIMATE_AND_ENVIRONMENT',
  COMMERCE: 'COMMERCE',
  DEMOGRAPHICS: 'DEMOGRAPHICS',
  ECONOMICS: 'ECONOMICS',
  EDUCATION: 'EDUCATION',
  ENERGY: 'ENERGY',
  FINANCIAL: 'FINANCIAL',
  GAMING: 'GAMING',
  GEOSPATIAL: 'GEOSPATIAL',
  HEALTH: 'HEALTH',
  LOOKUP_TABLES: 'LOOKUP_TABLES',
  MANUFACTURING: 'MANUFACTURING',
  MEDIA: 'MEDIA',
  OTHER: 'OTHER',
  PUBLIC_SECTOR: 'PUBLIC_SECTOR',
  RETAIL: 'RETAIL',
  SECURITY: 'SECURITY',
  SCIENCE_AND_RESEARCH: 'SCIENCE_AND_RESEARCH',
  SPORTS: 'SPORTS',
  TRANSPORTATION_AND_LOGISTICS: 'TRANSPORTATION_AND_LOGISTICS',
  TRAVEL_AND_TOURISM: 'TRAVEL_AND_TOURISM',
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Cost = {
  FREE: 'FREE',
  PAID: 'PAID',
} as const;
export type Cost = (typeof Cost)[keyof typeof Cost] | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DataRefresh = {
  NONE: 'NONE',
  SECOND: 'SECOND',
  MINUTE: 'MINUTE',
  HOURLY: 'HOURLY',
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY',
  QUARTERLY: 'QUARTERLY',
  YEARLY: 'YEARLY',
} as const;
export type DataRefresh =
  | (typeof DataRefresh)[keyof typeof DataRefresh]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DeltaSharingRecipientType = {
  DELTA_SHARING_RECIPIENT_TYPE_DATABRICKS:
    'DELTA_SHARING_RECIPIENT_TYPE_DATABRICKS',
  DELTA_SHARING_RECIPIENT_TYPE_OPEN: 'DELTA_SHARING_RECIPIENT_TYPE_OPEN',
} as const;
export type DeltaSharingRecipientType =
  | (typeof DeltaSharingRecipientType)[keyof typeof DeltaSharingRecipientType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ExchangeFilterType = {
  GLOBAL_METASTORE_ID: 'GLOBAL_METASTORE_ID',
} as const;
export type ExchangeFilterType =
  | (typeof ExchangeFilterType)[keyof typeof ExchangeFilterType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FileParentType = {
  PROVIDER: 'PROVIDER',
  LISTING: 'LISTING',
  LISTING_RESOURCE: 'LISTING_RESOURCE',
} as const;
export type FileParentType =
  | (typeof FileParentType)[keyof typeof FileParentType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FileStatus = {
  /** Published files have been sanitized by Marketplace backend and can be viewed by consumers. */
  FILE_STATUS_PUBLISHED: 'FILE_STATUS_PUBLISHED',
  /** Created files start in staging. These are viewable by provider APIs but not consumer APIs. */
  FILE_STATUS_STAGING: 'FILE_STATUS_STAGING',
  /** Indicates this file is in the process of being sanitized. */
  FILE_STATUS_SANITIZING: 'FILE_STATUS_SANITIZING',
  /** Something went wrong with sanitization, refer to the status message for more information. */
  FILE_STATUS_SANITIZATION_FAILED: 'FILE_STATUS_SANITIZATION_FAILED',
} as const;
export type FileStatus =
  | (typeof FileStatus)[keyof typeof FileStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const FulfillmentType = {
  REQUEST_ACCESS: 'REQUEST_ACCESS',
  INSTALL: 'INSTALL',
} as const;
export type FulfillmentType =
  | (typeof FulfillmentType)[keyof typeof FulfillmentType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const InstallationStatus = {
  INSTALLED: 'INSTALLED',
  FAILED: 'FAILED',
} as const;
export type InstallationStatus =
  | (typeof InstallationStatus)[keyof typeof InstallationStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListingShareType = {
  SAMPLE: 'SAMPLE',
  FULL: 'FULL',
} as const;
export type ListingShareType =
  | (typeof ListingShareType)[keyof typeof ListingShareType]
  | (string & {});

/** Enums */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListingStatus = {
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  PUBLISHED: 'PUBLISHED',
  SUSPENDED: 'SUSPENDED',
} as const;
export type ListingStatus =
  | (typeof ListingStatus)[keyof typeof ListingStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListingTagType = {
  LISTING_TAG_TYPE_UNSPECIFIED: 'LISTING_TAG_TYPE_UNSPECIFIED',
  LISTING_TAG_TYPE_LANGUAGE: 'LISTING_TAG_TYPE_LANGUAGE',
  LISTING_TAG_TYPE_TASK: 'LISTING_TAG_TYPE_TASK',
} as const;
export type ListingTagType =
  | (typeof ListingTagType)[keyof typeof ListingTagType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const ListingType = {
  STANDARD: 'STANDARD',
  PERSONALIZED: 'PERSONALIZED',
} as const;
export type ListingType =
  | (typeof ListingType)[keyof typeof ListingType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const MarketplaceFileType = {
  PROVIDER_ICON: 'PROVIDER_ICON',
  EMBEDDED_NOTEBOOK: 'EMBEDDED_NOTEBOOK',
  APP: 'APP',
} as const;
export type MarketplaceFileType =
  | (typeof MarketplaceFileType)[keyof typeof MarketplaceFileType]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PersonalizationRequestStatus = {
  NEW: 'NEW',
  /** Pending already defined for ListingStatus */
  REQUEST_PENDING: 'REQUEST_PENDING',
  FULFILLED: 'FULFILLED',
  DENIED: 'DENIED',
} as const;
export type PersonalizationRequestStatus =
  | (typeof PersonalizationRequestStatus)[keyof typeof PersonalizationRequestStatus]
  | (string & {});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const Visibility = {
  PUBLIC: 'PUBLIC',
  PRIVATE: 'PRIVATE',
} as const;
export type Visibility =
  | (typeof Visibility)[keyof typeof Visibility]
  | (string & {});

export interface AddExchangeForListingRequest {
  listingId?: string | undefined;
  exchangeId?: string | undefined;
}

export interface AddExchangeForListingResponse {
  exchangeForListing?: ExchangeListing | undefined;
}

export interface BatchGetListingsRequest {
  ids?: string[] | undefined;
}

export interface BatchGetListingsResponse {
  listings?: Listing[] | undefined;
}

export interface BatchGetProvidersRequest {
  ids?: string[] | undefined;
}

export interface BatchGetProvidersResponse {
  providers?: ProviderInfo[] | undefined;
}

export interface ConsumerTerms {
  version?: string | undefined;
}

/** contact info for the consumer requesting data or performing a listing installation */
export interface ContactInfo {
  /** First name of the consumer contact. */
  firstName?: string | undefined;
  /** Last name of the consumer contact. */
  lastName?: string | undefined;
  /** Email address of the consumer contact. */
  email?: string | undefined;
  /** Company of the consumer contact. */
  company?: string | undefined;
}

export interface CreateExchangeFilterRequest {
  filter?: ExchangeFilter | undefined;
}

export interface CreateExchangeFilterResponse {
  filterId?: string | undefined;
}

export interface CreateExchangeRequest {
  exchange?: Exchange | undefined;
}

export interface CreateExchangeResponse {
  exchangeId?: string | undefined;
}

export interface CreateFileRequest {
  /** Provider profile or listing to attach the file to. */
  fileParent?: FileParent | undefined;
  /**
   * Purpose of the file. PROVIDER_ICON requires a PROVIDER parent; EMBEDDED_NOTEBOOK requires a
   * LISTING parent.
   */
  marketplaceFileType?: MarketplaceFileType | undefined;
  /**
   * MIME type of the file content: text/html for notebooks; image/png, image/jpeg or image/svg+xml
   * for icons.
   */
  mimeType?: string | undefined;
  /** Name shown to consumers for the file, for example a notebook title. At most 255 characters. */
  displayName?: string | undefined;
}

export interface CreateFileResponse {
  /** Short-lived URL for uploading the file content with an HTTP PUT request. */
  uploadUrl?: string | undefined;
  /** Metadata of the created file. */
  fileInfo?: FileInfo | undefined;
}

export interface CreateInstallationRequest {
  listingId?: string | undefined;
  shareName?: string | undefined;
  catalogName?: string | undefined;
  /** for git repo installations */
  repoDetail?: RepoInstallation | undefined;
  recipientType?: DeltaSharingRecipientType | undefined;
  acceptedConsumerTerms?: ConsumerTerms | undefined;
}

export interface CreateInstallationResponse {
  installation?: InstallationDetail | undefined;
}

export interface CreateListingRequest {
  /** Listing to create. */
  listing?: Listing | undefined;
}

export interface CreateListingResponse {
  /** ID of the created listing. */
  listingId?: string | undefined;
}

/**
 * Data request messages
 * also creates a lead (maybe)
 */
export interface CreatePersonalizationRequest {
  listingId?: string | undefined;
  comment?: string | undefined;
  intendedUse?: string | undefined;
  firstName?: string | undefined;
  lastName?: string | undefined;
  company?: string | undefined;
  isFromLighthouse?: boolean | undefined;
  recipientType?: DeltaSharingRecipientType | undefined;
  acceptedConsumerTerms?: ConsumerTerms | undefined;
}

export interface CreatePersonalizationResponse {
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CreateProviderAnalyticsDashboardRequest {}

export interface CreateProviderAnalyticsDashboardResponse {
  /** Marketplace-specific ID of the dashboard record, distinct from the AI/BI dashboard ID. */
  id?: string | undefined;
}

export interface CreateProviderRequest {
  /** Provider profile to create. */
  provider?: ProviderInfo | undefined;
}

export interface CreateProviderResponse {
  /** ID of the created provider profile. */
  id?: string | undefined;
}

export interface DataRefreshInfo {
  /** Number of time units. Must be greater than zero. */
  interval?: bigint | undefined;
  /** Time unit that the interval is expressed in. */
  unit?: DataRefresh | undefined;
}

export interface DeleteExchangeFilterRequest {
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteExchangeFilterResponse {}

export interface DeleteExchangeRequest {
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteExchangeResponse {}

export interface DeleteFileRequest {
  /** ID of the file to delete. */
  fileId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteFileResponse {}

export interface DeleteInstallationRequest {
  listingId?: string | undefined;
  installationId?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteInstallationResponse {}

export interface DeleteListingRequest {
  /** ID of the listing to delete. */
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteListingResponse {}

export interface DeleteProviderRequest {
  /** ID of the provider profile to delete. */
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeleteProviderResponse {}

export interface Exchange {
  id?: string | undefined;
  name?: string | undefined;
  comment?: string | undefined;
  filters?: ExchangeFilter[] | undefined;
  createdAt?: bigint | undefined;
  createdBy?: string | undefined;
  updatedAt?: bigint | undefined;
  updatedBy?: string | undefined;
  linkedListings?: ExchangeListing[] | undefined;
}

export interface ExchangeFilter {
  id?: string | undefined;
  exchangeId?: string | undefined;
  filterValue?: string | undefined;
  name?: string | undefined;
  createdAt?: bigint | undefined;
  createdBy?: string | undefined;
  updatedAt?: bigint | undefined;
  updatedBy?: string | undefined;
  filterType?: ExchangeFilterType | undefined;
}

export interface ExchangeListing {
  id?: string | undefined;
  exchangeId?: string | undefined;
  exchangeName?: string | undefined;
  listingId?: string | undefined;
  listingName?: string | undefined;
  createdAt?: bigint | undefined;
  createdBy?: string | undefined;
}

export interface FileInfo {
  /** ID of the file. */
  id?: string | undefined;
  /** Purpose of the file, such as a provider icon or a notebook attached to a listing. */
  marketplaceFileType?: MarketplaceFileType | undefined;
  /** Provider or listing that the file belongs to. */
  fileParent?: FileParent | undefined;
  /** MIME type of the file content, for example text/html for notebooks or image/png for icons. */
  mimeType?: string | undefined;
  /** Short-lived URL for downloading the file content. */
  downloadLink?: string | undefined;
  /** Time the file was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Time the file was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Name displayed to users for applicable files, e.g. embedded notebooks */
  displayName?: string | undefined;
  /**
   * Processing status of the file. New files start in FILE_STATUS_STAGING and become
   * FILE_STATUS_PUBLISHED after Databricks has sanitized them.
   */
  status?: FileStatus | undefined;
  /** Populated if status is in a failed state with more information on reason for the failure. */
  statusMessage?: string | undefined;
}

export interface FileParent {
  /** ID of the provider or listing that the file belongs to. */
  parentId?: string | undefined;
  /** Type of the parent: PROVIDER for provider icons, LISTING for notebooks attached to a listing. */
  fileParentType?: FileParentType | undefined;
}

export interface GetAllPersonalizationRequestsForConsumerResponse {
  personalizationRequests?: PersonalizationRequest[] | undefined;
  nextPageToken?: string | undefined;
}

export interface GetExchangeRequest {
  id?: string | undefined;
}

export interface GetExchangeResponse {
  exchange?: Exchange | undefined;
}

export interface GetFileRequest {
  /** ID of the file. */
  fileId?: string | undefined;
}

export interface GetFileResponse {
  /** Metadata of the file. */
  fileInfo?: FileInfo | undefined;
}

export interface GetInstallationDetailsRequest {
  listingId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

/**
 * this is effectively a static request for now and will return latest version of the dashboard template
 * that exists on server.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface GetLatestVersionProviderAnalyticsDashboardRequest {}

export interface GetLatestVersionProviderAnalyticsDashboardResponse {
  /** Latest available version of the dashboard template. */
  version?: bigint | undefined;
}

export interface GetListingContentMetadataRequest {
  listingId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface GetListingContentMetadataResponse {
  sharedDataObjects?: SharedDataObject[] | undefined;
  nextPageToken?: string | undefined;
}

export interface GetListingRequest {
  /** ID of the listing. */
  id?: string | undefined;
}

export interface GetListingResponse {
  /** The requested listing. */
  listing?: Listing | undefined;
}

export interface GetListingsResponse {
  /** Listings on this page. */
  listings?: Listing[] | undefined;
  /** Token for the next page. Not set when there are no more results. */
  nextPageToken?: string | undefined;
}

export interface GetPersonalizationRequestsForConsumerRequest {
  listingId?: string | undefined;
}

export interface GetPersonalizationRequestsForConsumerResponse {
  personalizationRequests?: PersonalizationRequest[] | undefined;
}

export interface GetPersonalizationRequestsForProviderRequest {
  /** Token from the next_page_token field of a previous response. Omit to get the first page. */
  pageToken?: string | undefined;
  /** Maximum number of results to return per page. */
  pageSize?: number | undefined;
}

export interface GetPersonalizationRequestsForProviderResponse {
  /** Personalization requests on this page. */
  personalizationRequests?: PersonalizationRequest[] | undefined;
  /** Token for the next page. Not set when there are no more results. */
  nextPageToken?: string | undefined;
}

export interface GetProviderRequest {
  /** ID of the provider profile. */
  id?: string | undefined;
}

export interface GetProviderResponse {
  /** The requested provider profile. */
  provider?: ProviderInfo | undefined;
}

export interface GetPublishedListingForConsumerRequest {
  id?: string | undefined;
}

export interface GetPublishedListingForConsumerResponse {
  listing?: Listing | undefined;
}

export interface GetPublishedListingsForConsumerResponse {
  listings?: Listing[] | undefined;
  nextPageToken?: string | undefined;
}

export interface GetPublishedProviderForConsumerRequest {
  id?: string | undefined;
}

export interface GetPublishedProviderForConsumerResponse {
  provider?: ProviderInfo | undefined;
}

export interface InstallationDetail {
  id?: string | undefined;
  listingId?: string | undefined;
  shareName?: string | undefined;
  catalogName?: string | undefined;
  installedOn?: bigint | undefined;
  status?: InstallationStatus | undefined;
  errorMessage?: string | undefined;
  listingName?: string | undefined;
  repoName?: string | undefined;
  repoPath?: string | undefined;
  recipientType?: DeltaSharingRecipientType | undefined;
  tokens?: TokenInfo[] | undefined;
  tokenDetail?: TokenDetail | undefined;
}

export interface ListAllInstallationsResponse {
  installations?: InstallationDetail[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListExchangeFiltersRequest {
  exchangeId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListExchangeFiltersResponse {
  filters?: ExchangeFilter[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListExchangesForListingRequest {
  listingId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListExchangesForListingResponse {
  exchangeListing?: ExchangeListing[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListExchangesRequest {
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListExchangesResponse {
  exchanges?: Exchange[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListFilesRequest {
  /** Provider profile or listing whose files to list. */
  fileParent?: FileParent | undefined;
  /** Token from the next_page_token field of a previous response. Omit to get the first page. */
  pageToken?: string | undefined;
  /** Maximum number of results to return per page. */
  pageSize?: number | undefined;
}

export interface ListFilesResponse {
  /** Files on this page. */
  fileInfos?: FileInfo[] | undefined;
  /** Token for the next page. Not set when there are no more results. */
  nextPageToken?: string | undefined;
}

export interface ListFulfillmentsResponse {
  fulfillments?: ListingFulfillment[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListInstallationsRequest {
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListInstallationsResponse {
  installations?: InstallationDetail[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListListingFulfillmentsRequest {
  listingId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListListingsForExchangeRequest {
  exchangeId?: string | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface ListListingsForExchangeResponse {
  exchangeListings?: ExchangeListing[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ListListingsRequest {
  /** Token from the next_page_token field of a previous response. Omit to get the first page. */
  pageToken?: string | undefined;
  /** Maximum number of results to return per page. */
  pageSize?: number | undefined;
}

export interface ListPersonalizationRequestsForConsumerRequest {
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ListProviderAnalyticsDashboardRequest {}

export interface ListProviderAnalyticsDashboardResponse {
  /** Marketplace-specific ID of the dashboard record. Use it as the `id` when updating the dashboard. */
  id?: string | undefined;
  /** Version of the dashboard template that the dashboard was created or last updated from. */
  version?: bigint | undefined;
  /** ID of the AI/BI dashboard in the workspace. Use it to open the dashboard. */
  dashboardId?: string | undefined;
}

export interface ListProvidersRequest {
  /** Token from the next_page_token field of a previous response. Omit to get the first page. */
  pageToken?: string | undefined;
  /** Maximum number of results to return per page. */
  pageSize?: number | undefined;
}

export interface ListProvidersResponse {
  /** Provider profiles on this page. */
  providers?: ProviderInfo[] | undefined;
  /** Token for the next page. Not set when there are no more results. */
  nextPageToken?: string | undefined;
}

/** Listing messages */
export interface ListPublishedListingsForConsumerRequest {
  pageToken?: string | undefined;
  pageSize?: number | undefined;
  /** Matches any of the following asset types */
  assets?: AssetType[] | undefined;
  /** Matches any of the following categories */
  categories?: Category[] | undefined;
  /** Matches listings with this tag */
  tags?: ListingTag | undefined;
  /** Filters each listing based on if it is free. */
  isFree?: boolean | undefined;
  /** Filters each listing based on if it is a private exchange. */
  isPrivateExchange?: boolean | undefined;
  /** Filters each listing based on whether it is a staff pick. */
  isStaffPick?: boolean | undefined;
  /** Matches any of the following provider ids */
  providerIds?: string[] | undefined;
}

export interface ListPublishedProvidersForConsumerRequest {
  pageToken?: string | undefined;
  pageSize?: number | undefined;
  isFeatured?: boolean | undefined;
}

export interface ListPublishedProvidersForConsumerResponse {
  providers?: ProviderInfo[] | undefined;
  nextPageToken?: string | undefined;
}

/**
 * A Marketplace listing: a data product that a provider offers to consumers. The summary holds
 * the listing's identity, status and sharing configuration, and the detail holds the descriptive
 * content that consumers see on the listing page.
 */
export interface Listing {
  /** ID of the listing. Assigned by the server; not allowed in create requests. */
  id?: string | undefined;
  /** Identity, status and sharing configuration of the listing. */
  summary?: ListingSummary | undefined;
  /**
   * Descriptive content shown to consumers on the listing page, such as the description, links and
   * data attributes.
   */
  detail?: ListingDetail | undefined;
}

export interface ListingDetail {
  /**
   * Detailed description of the data product. Supports basic Markdown formatting such as bold,
   * italics and lists.
   */
  description?: string | undefined;
  /**
   * URL of the terms of service for the listing. Defaults to the provider profile's terms of
   * service link when empty.
   */
  termsOfService?: string | undefined;
  /** URL of documentation that helps consumers use the data product. */
  documentationLink?: string | undefined;
  /** URL where consumers can get support for the listing. */
  supportLink?: string | undefined;
  fileIds?: string[] | undefined;
  /**
   * URL of the privacy policy for the listing. Defaults to the provider profile's privacy policy
   * link when empty.
   */
  privacyPolicyLink?: string | undefined;
  /**
   * Sample notebooks attached to the listing. Create each notebook with createFile, using the
   * EMBEDDED_NOTEBOOK file type and the listing as the parent, and reference it here.
   */
  embeddedNotebookFileInfos?: FileInfo[] | undefined;
  /** Which geo region the listing data is collected from */
  geographicalCoverage?: string | undefined;
  /** Whether the dataset is free or paid */
  cost?: Cost | undefined;
  /** What the pricing model is (e.g. paid, subscription, paid upfront); should only be present if cost is paid */
  pricingModel?: string | undefined;
  /** How often data is updated */
  updateFrequency?: DataRefreshInfo | undefined;
  /** Smallest unit of time in the dataset */
  collectionGranularity?: DataRefreshInfo | undefined;
  /** The starting date timestamp for when the data spans */
  collectionDateStart?: bigint | undefined;
  /** The ending date timestamp for when the data spans */
  collectionDateEnd?: bigint | undefined;
  /** Where/how the data is sourced */
  dataSource?: string | undefined;
  /** size of the dataset in GB */
  size?: number | undefined;
  /**
   * Types of assets included in the listing. At least one is required unless the listing is a
   * DRAFT. Duplicate values are ignored.
   */
  assets?: AssetType[] | undefined;
  /** License of the data asset. Required for listings with model-based assets. */
  license?: string | undefined;
  /**
   * Tags that annotate the listing with fixed, low-cardinality values, such as supported languages
   * or tasks.
   */
  tags?: ListingTag[] | undefined;
}

export interface ListingFulfillment {
  listingId?: string | undefined;
  fulfillmentType?: FulfillmentType | undefined;
  shareInfo?: ShareInfo | undefined;
  repoInfo?: RepoInfo | undefined;
  recipientType?: DeltaSharingRecipientType | undefined;
}

export interface ListingSetting {
  /**
   * PUBLIC listings are visible to all consumers in the Marketplace. PRIVATE listings are visible
   * only to members of the private exchanges that they are shared in.
   */
  visibility?: Visibility | undefined;
}

export interface ListingSummary {
  /** Display name of the listing. Must start with a letter or digit and be at most 100 characters. */
  name?: string | undefined;
  /** One-line subtitle shown with the listing name. */
  subtitle?: string | undefined;
  /**
   * Publication status of the listing. Only PUBLISHED listings are visible to consumers; create a
   * listing as DRAFT and set the status to PUBLISHED when it is ready.
   */
  status?: ListingStatus | undefined;
  /**
   * Delta Sharing share that holds the listing's data assets. Required to publish a STANDARD
   * listing, except for app and MCP server listings; notebook and Git repo listings can use
   * git_repo instead. The caller must have access to the share.
   */
  share?: ShareInfo | undefined;
  /** Cloud and region of the provider's Unity Catalog metastore. Not allowed in create requests. */
  providerRegion?: RegionInfo | undefined;
  /**
   * Listing settings, such as whether the listing is visible in the public Marketplace or only in
   * private exchanges.
   */
  setting?: ListingSetting | undefined;
  /** Time the listing was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Name of the user who created the listing. */
  createdBy?: string | undefined;
  /** Time the listing was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Name of the user who last updated the listing. */
  updatedBy?: string | undefined;
  publishedAt?: bigint | undefined;
  publishedBy?: string | undefined;
  /**
   * Categories that consumers can use to filter listings. They also appear as tags on the listing
   * tile and detail page.
   */
  categories?: Category[] | undefined;
  /**
   * How consumers get access to the listing. STANDARD listings are instantly available; PERSONALIZED
   * listings require the provider to approve each consumer request. Cannot be changed after the
   * listing is created.
   */
  listingType?: ListingType | undefined;
  /** ID of the user who created the listing. */
  createdById?: bigint | undefined;
  /** ID of the user who last updated the listing. */
  updatedById?: bigint | undefined;
  /** ID of the provider profile that owns the listing. */
  providerId?: string | undefined;
  /**
   * IDs of the private exchanges that the listing is shared in. A listing can be linked to at most
   * 10 exchanges.
   */
  exchangeIds?: string[] | undefined;
  /**
   * Git repository that holds the listing's assets, used instead of a share for notebook and Git
   * repo listings. A listing cannot have both a share and a Git repo.
   */
  gitRepo?: RepoInfo | undefined;
}

export interface ListingTag {
  /** Tag name (enum) */
  tagName?: ListingTagType | undefined;
  /** String representation of the tag value. Values should be string literals (no complex types) */
  tagValues?: string[] | undefined;
}

export interface PersonalizationRequest {
  /** ID of the personalization request. */
  id?: string | undefined;
  /** Cloud and region of the consumer's Unity Catalog metastore. */
  consumerRegion?: RegionInfo | undefined;
  /** Contact details that the consumer entered with the request. */
  contactInfo?: ContactInfo | undefined;
  /** Comment that the consumer entered with the request. */
  comment?: string | undefined;
  /** How the consumer intends to use the data product, as entered with the request. */
  intendedUse?: string | undefined;
  /** Current status of the request. */
  status?: PersonalizationRequestStatus | undefined;
  /** Reason that the provider gave in the most recent status update. */
  statusMessage?: string | undefined;
  /**
   * Share information is required for data listings
   * but should be empty/ignored for non-data listings (MCP and App).
   */
  share?: ShareInfo | undefined;
  /** Time the request was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** ID of the listing that the request was made for. */
  listingId?: string | undefined;
  /** Time the request was last updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** ID of the consumer's Unity Catalog metastore. */
  metastoreId?: string | undefined;
  /** Name of the listing that the request was made for. */
  listingName?: string | undefined;
  isFromLighthouse?: boolean | undefined;
  /** ID of the provider profile that owns the listing. */
  providerId?: string | undefined;
  /**
   * How the consumer receives the shared data: DELTA_SHARING_RECIPIENT_TYPE_DATABRICKS for a consumer
   * on a Databricks workspace, DELTA_SHARING_RECIPIENT_TYPE_OPEN for a consumer on another platform
   * who uses a credential file.
   */
  recipientType?: DeltaSharingRecipientType | undefined;
}

export interface ProviderInfo {
  /** ID of the provider profile. Assigned by the server; not allowed in create or update requests. */
  id?: string | undefined;
  /** Display name of the provider. Consumers can filter listings by provider name. */
  name?: string | undefined;
  /**
   * Description of the provider organization, shown on the provider profile and on all of its
   * listings.
   */
  description?: string | undefined;
  /** URL for downloading the provider icon. Populated by the server from icon_file_id. */
  iconFilePath?: string | undefined;
  /** Email address that Databricks uses to contact the provider. Not shown to consumers. */
  businessContactEmail?: string | undefined;
  /**
   * Email address that consumers can use to request support. Shown on all of the provider's
   * listings.
   */
  supportContactEmail?: string | undefined;
  /**
   * Whether Databricks features the provider in the Marketplace. Set by Databricks; not allowed in
   * create or update requests.
   */
  isFeatured?: boolean | undefined;
  /** published_by is only applicable to data aggregators (e.g. Crux) */
  publishedBy?: string | undefined;
  /** URL of the provider's website. Shown on all of the provider's listings. */
  companyWebsiteLink?: string | undefined;
  /** ID of the provider icon file, created with createFile using the PROVIDER_ICON file type. */
  iconFileId?: string | undefined;
  /**
   * URL of the provider's terms of service. Shown on all of the provider's listings unless a listing
   * sets its own terms of service.
   */
  termOfServiceLink?: string | undefined;
  /**
   * URL of the provider's privacy policy. Shown on all of the provider's listings unless a listing
   * sets its own privacy policy.
   */
  privacyPolicyLink?: string | undefined;
  /**
   * ID of the provider icon file used in dark mode, created with createFile using the PROVIDER_ICON
   * file type.
   */
  darkModeIconFileId?: string | undefined;
  /**
   * URL for downloading the dark mode provider icon. Populated by the server from
   * dark_mode_icon_file_id.
   */
  darkModeIconFilePath?: string | undefined;
}

export interface RegionInfo {
  /** Cloud provider: aws, azure or gcp. */
  cloud?: string | undefined;
  /** Cloud region, for example us-west-2. */
  region?: string | undefined;
}

export interface RemoveExchangeForListingRequest {
  id?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface RemoveExchangeForListingResponse {}

export interface RepoInfo {
  /** the git repo url e.g. https://github.com/databrickslabs/dolly.git */
  gitRepoUrl?: string | undefined;
}

export interface RepoInstallation {
  /** the user-specified repo name for their installed git repo listing */
  repoName?: string | undefined;
  /**
   * refers to the full url file path that navigates the user to the repo's entrypoint (e.g. a README.md file, or the repo file view in the unified UI)
   * should just be a relative path
   */
  repoPath?: string | undefined;
}

export interface SearchPublishedListingsForConsumerRequest {
  /** Fuzzy matches query */
  query?: string | undefined;
  isFree?: boolean | undefined;
  isPrivateExchange?: boolean | undefined;
  /** Matches any of the following provider ids */
  providerIds?: string[] | undefined;
  /** Matches any of the following categories */
  categories?: Category[] | undefined;
  /** Matches any of the following asset types */
  assets?: AssetType[] | undefined;
  pageToken?: string | undefined;
  pageSize?: number | undefined;
}

export interface SearchPublishedListingsForConsumerResponse {
  listings?: Listing[] | undefined;
  nextPageToken?: string | undefined;
}

export interface ShareInfo {
  /** Name of the Delta Sharing share in the provider's Unity Catalog metastore. */
  name?: string | undefined;
  type?: ListingShareType | undefined;
}

export interface SharedDataObject {
  /** Name of the shared object */
  name?: string | undefined;
  /** The type of the data object. Could be one of: TABLE, SCHEMA, NOTEBOOK_FILE, MODEL, VOLUME */
  dataObjectType?: string | undefined;
}

export interface TokenDetail {
  /**
   * These field names must follow the delta sharing protocol.
   * Original message: RetrieveToken.Response in managed-catalog/api/messages/recipient.proto
   */
  shareCredentialsVersion?: number | undefined;
  bearerToken?: string | undefined;
  endpoint?: string | undefined;
  expirationTime?: string | undefined;
}

export interface TokenInfo {
  /** Unique id of the Recipient Token. */
  id?: string | undefined;
  /** Time at which this Recipient Token was created, in epoch milliseconds. */
  createdAt?: bigint | undefined;
  /** Username of Recipient Token creator. */
  createdBy?: string | undefined;
  /**
   * Full activation url to retrieve the access token.
   * It will be empty if the token is already retrieved.
   */
  activationUrl?: string | undefined;
  /** Expiration timestamp of the token in epoch milliseconds. */
  expirationTime?: bigint | undefined;
  /** Time at which this Recipient Token was updated, in epoch milliseconds. */
  updatedAt?: bigint | undefined;
  /** Username of Recipient Token updater. */
  updatedBy?: string | undefined;
}

export interface UpdateExchangeFilterRequest {
  id?: string | undefined;
  filter?: ExchangeFilter | undefined;
}

export interface UpdateExchangeFilterResponse {
  filter?: ExchangeFilter | undefined;
}

export interface UpdateExchangeRequest {
  id?: string | undefined;
  exchange?: Exchange | undefined;
}

export interface UpdateExchangeResponse {
  exchange?: Exchange | undefined;
}

export interface UpdateInstallationRequest {
  listingId?: string | undefined;
  installationId?: string | undefined;
  installation?: InstallationDetail | undefined;
  rotateToken?: boolean | undefined;
}

export interface UpdateInstallationResponse {
  installation?: InstallationDetail | undefined;
}

export interface UpdateListingRequest {
  /** ID of the listing to update. */
  id?: string | undefined;
  /** Full definition of the listing, including the fields that are not changing. */
  listing?: Listing | undefined;
}

export interface UpdateListingResponse {
  /** The updated listing. */
  listing?: Listing | undefined;
}

export interface UpdatePersonalizationRequestStatusRequest {
  /** ID of the listing that the request was made for. */
  listingId?: string | undefined;
  /** ID of the personalization request. */
  requestId?: string | undefined;
  /**
   * New status of the request. Allowed transitions: NEW or REQUEST_PENDING to REQUEST_PENDING,
   * FULFILLED or DENIED; FULFILLED to DENIED; DENIED to REQUEST_PENDING.
   */
  status?: PersonalizationRequestStatus | undefined;
  /** Message for the consumer that explains the status change, at most 255 characters. */
  reason?: string | undefined;
  /**
   * Share to grant the consumer access to. Required when fulfilling a request for a listing with data
   * assets and not allowed with other statuses. Ignored for app and MCP server listings.
   */
  share?: ShareInfo | undefined;
}

export interface UpdatePersonalizationRequestStatusResponse {
  /** The updated personalization request. */
  request?: PersonalizationRequest | undefined;
}

export interface UpdateProviderAnalyticsDashboardRequest {
  /**
   * Marketplace-specific ID of the dashboard record, as returned when the dashboard was created or
   * retrieved.
   */
  id?: string | undefined;
  /**
   * Version of the dashboard template to update to. Must be newer than the version that the
   * dashboard currently uses; use the version returned by getLatestVersionProviderAnalyticsDashboard.
   */
  version?: bigint | undefined;
}

export interface UpdateProviderAnalyticsDashboardResponse {
  /** Marketplace-specific ID of the dashboard record, the same as in the request. */
  id?: string | undefined;
  /** Version of the dashboard template that the dashboard now uses. */
  version?: bigint | undefined;
  /** ID of the AI/BI dashboard that now contains the updated template. */
  dashboardId?: string | undefined;
}

export interface UpdateProviderRequest {
  /** ID of the provider profile to update. */
  id?: string | undefined;
  /** Full definition of the provider profile, including the fields that are not changing. */
  provider?: ProviderInfo | undefined;
}

export interface UpdateProviderResponse {
  /** The updated provider profile. */
  provider?: ProviderInfo | undefined;
}

export const unmarshalAddExchangeForListingRequestSchema: z.ZodType<AddExchangeForListingRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      exchange_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      exchangeId: d.exchange_id,
    }));

export const unmarshalAddExchangeForListingResponseSchema: z.ZodType<AddExchangeForListingResponse> =
  z
    .object({
      exchange_for_listing: z
        .lazy(() => unmarshalExchangeListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchangeForListing: d.exchange_for_listing,
    }));

export const unmarshalBatchGetListingsRequestSchema: z.ZodType<BatchGetListingsRequest> =
  z
    .object({
      ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ids: d.ids,
    }));

export const unmarshalBatchGetListingsResponseSchema: z.ZodType<BatchGetListingsResponse> =
  z
    .object({
      listings: z
        .array(z.lazy(() => unmarshalListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listings: d.listings,
    }));

export const unmarshalBatchGetProvidersRequestSchema: z.ZodType<BatchGetProvidersRequest> =
  z
    .object({
      ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      ids: d.ids,
    }));

export const unmarshalBatchGetProvidersResponseSchema: z.ZodType<BatchGetProvidersResponse> =
  z
    .object({
      providers: z
        .array(z.lazy(() => unmarshalProviderInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providers: d.providers,
    }));

export const unmarshalConsumerTermsSchema: z.ZodType<ConsumerTerms> = z
  .object({
    version: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    version: d.version,
  }));

export const unmarshalContactInfoSchema: z.ZodType<ContactInfo> = z
  .object({
    first_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    last_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    company: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    firstName: d.first_name,
    lastName: d.last_name,
    email: d.email,
    company: d.company,
  }));

export const unmarshalCreateExchangeFilterRequestSchema: z.ZodType<CreateExchangeFilterRequest> =
  z
    .object({
      filter: z
        .lazy(() => unmarshalExchangeFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filter: d.filter,
    }));

export const unmarshalCreateExchangeFilterResponseSchema: z.ZodType<CreateExchangeFilterResponse> =
  z
    .object({
      filter_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filterId: d.filter_id,
    }));

export const unmarshalCreateExchangeRequestSchema: z.ZodType<CreateExchangeRequest> =
  z
    .object({
      exchange: z
        .lazy(() => unmarshalExchangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchange: d.exchange,
    }));

export const unmarshalCreateExchangeResponseSchema: z.ZodType<CreateExchangeResponse> =
  z
    .object({
      exchange_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchangeId: d.exchange_id,
    }));

export const unmarshalCreateFileRequestSchema: z.ZodType<CreateFileRequest> = z
  .object({
    file_parent: z
      .lazy(() => unmarshalFileParentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    marketplace_file_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    mime_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    display_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileParent: d.file_parent,
    marketplaceFileType: d.marketplace_file_type,
    mimeType: d.mime_type,
    displayName: d.display_name,
  }));

export const unmarshalCreateFileResponseSchema: z.ZodType<CreateFileResponse> =
  z
    .object({
      upload_url: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      file_info: z
        .lazy(() => unmarshalFileInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      uploadUrl: d.upload_url,
      fileInfo: d.file_info,
    }));

export const unmarshalCreateInstallationRequestSchema: z.ZodType<CreateInstallationRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      repo_detail: z
        .lazy(() => unmarshalRepoInstallationSchema)
        .nullish()
        .transform(v => v ?? undefined),
      recipient_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      accepted_consumer_terms: z
        .lazy(() => unmarshalConsumerTermsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      shareName: d.share_name,
      catalogName: d.catalog_name,
      repoDetail: d.repo_detail,
      recipientType: d.recipient_type,
      acceptedConsumerTerms: d.accepted_consumer_terms,
    }));

export const unmarshalCreateInstallationResponseSchema: z.ZodType<CreateInstallationResponse> =
  z
    .object({
      installation: z
        .lazy(() => unmarshalInstallationDetailSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      installation: d.installation,
    }));

export const unmarshalCreateListingRequestSchema: z.ZodType<CreateListingRequest> =
  z
    .object({
      listing: z
        .lazy(() => unmarshalListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listing: d.listing,
    }));

export const unmarshalCreateListingResponseSchema: z.ZodType<CreateListingResponse> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
    }));

export const unmarshalCreatePersonalizationRequestSchema: z.ZodType<CreatePersonalizationRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      intended_use: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      first_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      last_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      company: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_from_lighthouse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      accepted_consumer_terms: z
        .lazy(() => unmarshalConsumerTermsSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      comment: d.comment,
      intendedUse: d.intended_use,
      firstName: d.first_name,
      lastName: d.last_name,
      company: d.company,
      isFromLighthouse: d.is_from_lighthouse,
      recipientType: d.recipient_type,
      acceptedConsumerTerms: d.accepted_consumer_terms,
    }));

export const unmarshalCreatePersonalizationResponseSchema: z.ZodType<CreatePersonalizationResponse> =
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

export const unmarshalCreateProviderAnalyticsDashboardRequestSchema: z.ZodType<CreateProviderAnalyticsDashboardRequest> =
  z.object({});

export const unmarshalCreateProviderAnalyticsDashboardResponseSchema: z.ZodType<CreateProviderAnalyticsDashboardResponse> =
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

export const unmarshalCreateProviderRequestSchema: z.ZodType<CreateProviderRequest> =
  z
    .object({
      provider: z
        .lazy(() => unmarshalProviderInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      provider: d.provider,
    }));

export const unmarshalCreateProviderResponseSchema: z.ZodType<CreateProviderResponse> =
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

export const unmarshalDataRefreshInfoSchema: z.ZodType<DataRefreshInfo> = z
  .object({
    interval: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    unit: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    interval: d.interval,
    unit: d.unit,
  }));

export const unmarshalDeleteExchangeFilterRequestSchema: z.ZodType<DeleteExchangeFilterRequest> =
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

export const unmarshalDeleteExchangeFilterResponseSchema: z.ZodType<DeleteExchangeFilterResponse> =
  z.object({});

export const unmarshalDeleteExchangeRequestSchema: z.ZodType<DeleteExchangeRequest> =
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

export const unmarshalDeleteExchangeResponseSchema: z.ZodType<DeleteExchangeResponse> =
  z.object({});

export const unmarshalDeleteFileRequestSchema: z.ZodType<DeleteFileRequest> = z
  .object({
    file_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileId: d.file_id,
  }));

export const unmarshalDeleteFileResponseSchema: z.ZodType<DeleteFileResponse> =
  z.object({});

export const unmarshalDeleteInstallationRequestSchema: z.ZodType<DeleteInstallationRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      installation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      installationId: d.installation_id,
    }));

export const unmarshalDeleteInstallationResponseSchema: z.ZodType<DeleteInstallationResponse> =
  z.object({});

export const unmarshalDeleteListingRequestSchema: z.ZodType<DeleteListingRequest> =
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

export const unmarshalDeleteListingResponseSchema: z.ZodType<DeleteListingResponse> =
  z.object({});

export const unmarshalDeleteProviderRequestSchema: z.ZodType<DeleteProviderRequest> =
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

export const unmarshalDeleteProviderResponseSchema: z.ZodType<DeleteProviderResponse> =
  z.object({});

export const unmarshalExchangeSchema: z.ZodType<Exchange> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    comment: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filters: z
      .array(z.lazy(() => unmarshalExchangeFilterSchema))
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    linked_listings: z
      .array(z.lazy(() => unmarshalExchangeListingSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    comment: d.comment,
    filters: d.filters,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    linkedListings: d.linked_listings,
  }));

export const unmarshalExchangeFilterSchema: z.ZodType<ExchangeFilter> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    exchange_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_value: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    filter_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    exchangeId: d.exchange_id,
    filterValue: d.filter_value,
    name: d.name,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    filterType: d.filter_type,
  }));

export const unmarshalExchangeListingSchema: z.ZodType<ExchangeListing> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    exchange_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    exchange_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    listing_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    listing_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    exchangeId: d.exchange_id,
    exchangeName: d.exchange_name,
    listingId: d.listing_id,
    listingName: d.listing_name,
    createdAt: d.created_at,
    createdBy: d.created_by,
  }));

export const unmarshalFileInfoSchema: z.ZodType<FileInfo> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    marketplace_file_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_parent: z
      .lazy(() => unmarshalFileParentSchema)
      .nullish()
      .transform(v => v ?? undefined),
    mime_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    download_link: z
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
    display_name: z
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
  })
  .transform(d => ({
    id: d.id,
    marketplaceFileType: d.marketplace_file_type,
    fileParent: d.file_parent,
    mimeType: d.mime_type,
    downloadLink: d.download_link,
    createdAt: d.created_at,
    updatedAt: d.updated_at,
    displayName: d.display_name,
    status: d.status,
    statusMessage: d.status_message,
  }));

export const unmarshalFileParentSchema: z.ZodType<FileParent> = z
  .object({
    parent_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_parent_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    parentId: d.parent_id,
    fileParentType: d.file_parent_type,
  }));

export const unmarshalGetAllPersonalizationRequestsForConsumerResponseSchema: z.ZodType<GetAllPersonalizationRequestsForConsumerResponse> =
  z
    .object({
      personalization_requests: z
        .array(z.lazy(() => unmarshalPersonalizationRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      personalizationRequests: d.personalization_requests,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetExchangeRequestSchema: z.ZodType<GetExchangeRequest> =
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

export const unmarshalGetExchangeResponseSchema: z.ZodType<GetExchangeResponse> =
  z
    .object({
      exchange: z
        .lazy(() => unmarshalExchangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchange: d.exchange,
    }));

export const unmarshalGetFileRequestSchema: z.ZodType<GetFileRequest> = z
  .object({
    file_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileId: d.file_id,
  }));

export const unmarshalGetFileResponseSchema: z.ZodType<GetFileResponse> = z
  .object({
    file_info: z
      .lazy(() => unmarshalFileInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileInfo: d.file_info,
  }));

export const unmarshalGetInstallationDetailsRequestSchema: z.ZodType<GetInstallationDetailsRequest> =
  z
    .object({
      listing_id: z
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
      listingId: d.listing_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalGetLatestVersionProviderAnalyticsDashboardRequestSchema: z.ZodType<GetLatestVersionProviderAnalyticsDashboardRequest> =
  z.object({});

export const unmarshalGetLatestVersionProviderAnalyticsDashboardResponseSchema: z.ZodType<GetLatestVersionProviderAnalyticsDashboardResponse> =
  z
    .object({
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      version: d.version,
    }));

export const unmarshalGetListingContentMetadataRequestSchema: z.ZodType<GetListingContentMetadataRequest> =
  z
    .object({
      listing_id: z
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
      listingId: d.listing_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalGetListingContentMetadataResponseSchema: z.ZodType<GetListingContentMetadataResponse> =
  z
    .object({
      shared_data_objects: z
        .array(z.lazy(() => unmarshalSharedDataObjectSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      sharedDataObjects: d.shared_data_objects,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetListingRequestSchema: z.ZodType<GetListingRequest> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
  }));

export const unmarshalGetListingResponseSchema: z.ZodType<GetListingResponse> =
  z
    .object({
      listing: z
        .lazy(() => unmarshalListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listing: d.listing,
    }));

export const unmarshalGetListingsResponseSchema: z.ZodType<GetListingsResponse> =
  z
    .object({
      listings: z
        .array(z.lazy(() => unmarshalListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listings: d.listings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetPersonalizationRequestsForConsumerRequestSchema: z.ZodType<GetPersonalizationRequestsForConsumerRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
    }));

export const unmarshalGetPersonalizationRequestsForConsumerResponseSchema: z.ZodType<GetPersonalizationRequestsForConsumerResponse> =
  z
    .object({
      personalization_requests: z
        .array(z.lazy(() => unmarshalPersonalizationRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      personalizationRequests: d.personalization_requests,
    }));

export const unmarshalGetPersonalizationRequestsForProviderRequestSchema: z.ZodType<GetPersonalizationRequestsForProviderRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalGetPersonalizationRequestsForProviderResponseSchema: z.ZodType<GetPersonalizationRequestsForProviderResponse> =
  z
    .object({
      personalization_requests: z
        .array(z.lazy(() => unmarshalPersonalizationRequestSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      personalizationRequests: d.personalization_requests,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetProviderRequestSchema: z.ZodType<GetProviderRequest> =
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

export const unmarshalGetProviderResponseSchema: z.ZodType<GetProviderResponse> =
  z
    .object({
      provider: z
        .lazy(() => unmarshalProviderInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      provider: d.provider,
    }));

export const unmarshalGetPublishedListingForConsumerRequestSchema: z.ZodType<GetPublishedListingForConsumerRequest> =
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

export const unmarshalGetPublishedListingForConsumerResponseSchema: z.ZodType<GetPublishedListingForConsumerResponse> =
  z
    .object({
      listing: z
        .lazy(() => unmarshalListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listing: d.listing,
    }));

export const unmarshalGetPublishedListingsForConsumerResponseSchema: z.ZodType<GetPublishedListingsForConsumerResponse> =
  z
    .object({
      listings: z
        .array(z.lazy(() => unmarshalListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listings: d.listings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalGetPublishedProviderForConsumerRequestSchema: z.ZodType<GetPublishedProviderForConsumerRequest> =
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

export const unmarshalGetPublishedProviderForConsumerResponseSchema: z.ZodType<GetPublishedProviderForConsumerResponse> =
  z
    .object({
      provider: z
        .lazy(() => unmarshalProviderInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      provider: d.provider,
    }));

export const unmarshalInstallationDetailSchema: z.ZodType<InstallationDetail> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      catalog_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      installed_on: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      error_message: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      listing_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      repo_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      repo_path: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tokens: z
        .array(z.lazy(() => unmarshalTokenInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      token_detail: z
        .lazy(() => unmarshalTokenDetailSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      listingId: d.listing_id,
      shareName: d.share_name,
      catalogName: d.catalog_name,
      installedOn: d.installed_on,
      status: d.status,
      errorMessage: d.error_message,
      listingName: d.listing_name,
      repoName: d.repo_name,
      repoPath: d.repo_path,
      recipientType: d.recipient_type,
      tokens: d.tokens,
      tokenDetail: d.token_detail,
    }));

export const unmarshalListAllInstallationsResponseSchema: z.ZodType<ListAllInstallationsResponse> =
  z
    .object({
      installations: z
        .array(z.lazy(() => unmarshalInstallationDetailSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      installations: d.installations,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListExchangeFiltersRequestSchema: z.ZodType<ListExchangeFiltersRequest> =
  z
    .object({
      exchange_id: z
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
      exchangeId: d.exchange_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListExchangeFiltersResponseSchema: z.ZodType<ListExchangeFiltersResponse> =
  z
    .object({
      filters: z
        .array(z.lazy(() => unmarshalExchangeFilterSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filters: d.filters,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListExchangesForListingRequestSchema: z.ZodType<ListExchangesForListingRequest> =
  z
    .object({
      listing_id: z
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
      listingId: d.listing_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListExchangesForListingResponseSchema: z.ZodType<ListExchangesForListingResponse> =
  z
    .object({
      exchange_listing: z
        .array(z.lazy(() => unmarshalExchangeListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchangeListing: d.exchange_listing,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListExchangesRequestSchema: z.ZodType<ListExchangesRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListExchangesResponseSchema: z.ZodType<ListExchangesResponse> =
  z
    .object({
      exchanges: z
        .array(z.lazy(() => unmarshalExchangeSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchanges: d.exchanges,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListFilesRequestSchema: z.ZodType<ListFilesRequest> = z
  .object({
    file_parent: z
      .lazy(() => unmarshalFileParentSchema)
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
    fileParent: d.file_parent,
    pageToken: d.page_token,
    pageSize: d.page_size,
  }));

export const unmarshalListFilesResponseSchema: z.ZodType<ListFilesResponse> = z
  .object({
    file_infos: z
      .array(z.lazy(() => unmarshalFileInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    next_page_token: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    fileInfos: d.file_infos,
    nextPageToken: d.next_page_token,
  }));

export const unmarshalListFulfillmentsResponseSchema: z.ZodType<ListFulfillmentsResponse> =
  z
    .object({
      fulfillments: z
        .array(z.lazy(() => unmarshalListingFulfillmentSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      fulfillments: d.fulfillments,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListInstallationsRequestSchema: z.ZodType<ListInstallationsRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListInstallationsResponseSchema: z.ZodType<ListInstallationsResponse> =
  z
    .object({
      installations: z
        .array(z.lazy(() => unmarshalInstallationDetailSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      installations: d.installations,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListListingFulfillmentsRequestSchema: z.ZodType<ListListingFulfillmentsRequest> =
  z
    .object({
      listing_id: z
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
      listingId: d.listing_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListListingsForExchangeRequestSchema: z.ZodType<ListListingsForExchangeRequest> =
  z
    .object({
      exchange_id: z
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
      exchangeId: d.exchange_id,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListListingsForExchangeResponseSchema: z.ZodType<ListListingsForExchangeResponse> =
  z
    .object({
      exchange_listings: z
        .array(z.lazy(() => unmarshalExchangeListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchangeListings: d.exchange_listings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListListingsRequestSchema: z.ZodType<ListListingsRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListPersonalizationRequestsForConsumerRequestSchema: z.ZodType<ListPersonalizationRequestsForConsumerRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListProviderAnalyticsDashboardRequestSchema: z.ZodType<ListProviderAnalyticsDashboardRequest> =
  z.object({});

export const unmarshalListProviderAnalyticsDashboardResponseSchema: z.ZodType<ListProviderAnalyticsDashboardResponse> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      version: d.version,
      dashboardId: d.dashboard_id,
    }));

export const unmarshalListProvidersRequestSchema: z.ZodType<ListProvidersRequest> =
  z
    .object({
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
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalListProvidersResponseSchema: z.ZodType<ListProvidersResponse> =
  z
    .object({
      providers: z
        .array(z.lazy(() => unmarshalProviderInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providers: d.providers,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListPublishedListingsForConsumerRequestSchema: z.ZodType<ListPublishedListingsForConsumerRequest> =
  z
    .object({
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      assets: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      categories: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      tags: z
        .lazy(() => unmarshalListingTagSchema)
        .nullish()
        .transform(v => v ?? undefined),
      is_free: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      is_private_exchange: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      is_staff_pick: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      provider_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageToken: d.page_token,
      pageSize: d.page_size,
      assets: d.assets,
      categories: d.categories,
      tags: d.tags,
      isFree: d.is_free,
      isPrivateExchange: d.is_private_exchange,
      isStaffPick: d.is_staff_pick,
      providerIds: d.provider_ids,
    }));

export const unmarshalListPublishedProvidersForConsumerRequestSchema: z.ZodType<ListPublishedProvidersForConsumerRequest> =
  z
    .object({
      page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      page_size: z
        .number()
        .int()
        .nullish()
        .transform(v => v ?? undefined),
      is_featured: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageToken: d.page_token,
      pageSize: d.page_size,
      isFeatured: d.is_featured,
    }));

export const unmarshalListPublishedProvidersForConsumerResponseSchema: z.ZodType<ListPublishedProvidersForConsumerResponse> =
  z
    .object({
      providers: z
        .array(z.lazy(() => unmarshalProviderInfoSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      providers: d.providers,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalListingSchema: z.ZodType<Listing> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    summary: z
      .lazy(() => unmarshalListingSummarySchema)
      .nullish()
      .transform(v => v ?? undefined),
    detail: z
      .lazy(() => unmarshalListingDetailSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    summary: d.summary,
    detail: d.detail,
  }));

export const unmarshalListingDetailSchema: z.ZodType<ListingDetail> = z
  .object({
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    terms_of_service: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    documentation_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    support_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    file_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    privacy_policy_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    embedded_notebook_file_infos: z
      .array(z.lazy(() => unmarshalFileInfoSchema))
      .nullish()
      .transform(v => v ?? undefined),
    geographical_coverage: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    cost: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    pricing_model: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_frequency: z
      .lazy(() => unmarshalDataRefreshInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    collection_granularity: z
      .lazy(() => unmarshalDataRefreshInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    collection_date_start: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    collection_date_end: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    data_source: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    size: z
      .union([z.number(), z.bigint()])
      .transform(v => Number(v))
      .nullish()
      .transform(v => v ?? undefined),
    assets: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    license: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tags: z
      .array(z.lazy(() => unmarshalListingTagSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    description: d.description,
    termsOfService: d.terms_of_service,
    documentationLink: d.documentation_link,
    supportLink: d.support_link,
    fileIds: d.file_ids,
    privacyPolicyLink: d.privacy_policy_link,
    embeddedNotebookFileInfos: d.embedded_notebook_file_infos,
    geographicalCoverage: d.geographical_coverage,
    cost: d.cost,
    pricingModel: d.pricing_model,
    updateFrequency: d.update_frequency,
    collectionGranularity: d.collection_granularity,
    collectionDateStart: d.collection_date_start,
    collectionDateEnd: d.collection_date_end,
    dataSource: d.data_source,
    size: d.size,
    assets: d.assets,
    license: d.license,
    tags: d.tags,
  }));

export const unmarshalListingFulfillmentSchema: z.ZodType<ListingFulfillment> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      fulfillment_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share_info: z
        .lazy(() => unmarshalShareInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      repo_info: z
        .lazy(() => unmarshalRepoInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      recipient_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      fulfillmentType: d.fulfillment_type,
      shareInfo: d.share_info,
      repoInfo: d.repo_info,
      recipientType: d.recipient_type,
    }));

export const unmarshalListingSettingSchema: z.ZodType<ListingSetting> = z
  .object({
    visibility: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    visibility: d.visibility,
  }));

export const unmarshalListingSummarySchema: z.ZodType<ListingSummary> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    subtitle: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    status: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    share: z
      .lazy(() => unmarshalShareInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    provider_region: z
      .lazy(() => unmarshalRegionInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
    setting: z
      .lazy(() => unmarshalListingSettingSchema)
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    published_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    published_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    categories: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    listingType: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_by_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by_id: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    provider_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    exchange_ids: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    git_repo: z
      .lazy(() => unmarshalRepoInfoSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    subtitle: d.subtitle,
    status: d.status,
    share: d.share,
    providerRegion: d.provider_region,
    setting: d.setting,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    publishedAt: d.published_at,
    publishedBy: d.published_by,
    categories: d.categories,
    listingType: d.listingType,
    createdById: d.created_by_id,
    updatedById: d.updated_by_id,
    providerId: d.provider_id,
    exchangeIds: d.exchange_ids,
    gitRepo: d.git_repo,
  }));

export const unmarshalListingTagSchema: z.ZodType<ListingTag> = z
  .object({
    tag_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tag_values: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    tagName: d.tag_name,
    tagValues: d.tag_values,
  }));

export const unmarshalPersonalizationRequestSchema: z.ZodType<PersonalizationRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      consumer_region: z
        .lazy(() => unmarshalRegionInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      contact_info: z
        .lazy(() => unmarshalContactInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      comment: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      intended_use: z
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
      share: z
        .lazy(() => unmarshalShareInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      created_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      updated_at: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      metastore_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      listing_name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_from_lighthouse: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      provider_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      recipient_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      consumerRegion: d.consumer_region,
      contactInfo: d.contact_info,
      comment: d.comment,
      intendedUse: d.intended_use,
      status: d.status,
      statusMessage: d.status_message,
      share: d.share,
      createdAt: d.created_at,
      listingId: d.listing_id,
      updatedAt: d.updated_at,
      metastoreId: d.metastore_id,
      listingName: d.listing_name,
      isFromLighthouse: d.is_from_lighthouse,
      providerId: d.provider_id,
      recipientType: d.recipient_type,
    }));

export const unmarshalProviderInfoSchema: z.ZodType<ProviderInfo> = z
  .object({
    id: z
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
    icon_file_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    business_contact_email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    support_contact_email: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    is_featured: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    published_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    company_website_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    icon_file_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    term_of_service_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    privacy_policy_link: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dark_mode_icon_file_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    dark_mode_icon_file_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    description: d.description,
    iconFilePath: d.icon_file_path,
    businessContactEmail: d.business_contact_email,
    supportContactEmail: d.support_contact_email,
    isFeatured: d.is_featured,
    publishedBy: d.published_by,
    companyWebsiteLink: d.company_website_link,
    iconFileId: d.icon_file_id,
    termOfServiceLink: d.term_of_service_link,
    privacyPolicyLink: d.privacy_policy_link,
    darkModeIconFileId: d.dark_mode_icon_file_id,
    darkModeIconFilePath: d.dark_mode_icon_file_path,
  }));

export const unmarshalRegionInfoSchema: z.ZodType<RegionInfo> = z
  .object({
    cloud: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    region: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    cloud: d.cloud,
    region: d.region,
  }));

export const unmarshalRemoveExchangeForListingRequestSchema: z.ZodType<RemoveExchangeForListingRequest> =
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

export const unmarshalRemoveExchangeForListingResponseSchema: z.ZodType<RemoveExchangeForListingResponse> =
  z.object({});

export const unmarshalRepoInfoSchema: z.ZodType<RepoInfo> = z
  .object({
    git_repo_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    gitRepoUrl: d.git_repo_url,
  }));

export const unmarshalRepoInstallationSchema: z.ZodType<RepoInstallation> = z
  .object({
    repo_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    repo_path: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    repoName: d.repo_name,
    repoPath: d.repo_path,
  }));

export const unmarshalSearchPublishedListingsForConsumerRequestSchema: z.ZodType<SearchPublishedListingsForConsumerRequest> =
  z
    .object({
      query: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      is_free: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      is_private_exchange: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      provider_ids: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      categories: z
        .array(z.string())
        .nullish()
        .transform(v => v ?? undefined),
      assets: z
        .array(z.string())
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
      query: d.query,
      isFree: d.is_free,
      isPrivateExchange: d.is_private_exchange,
      providerIds: d.provider_ids,
      categories: d.categories,
      assets: d.assets,
      pageToken: d.page_token,
      pageSize: d.page_size,
    }));

export const unmarshalSearchPublishedListingsForConsumerResponseSchema: z.ZodType<SearchPublishedListingsForConsumerResponse> =
  z
    .object({
      listings: z
        .array(z.lazy(() => unmarshalListingSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listings: d.listings,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalShareInfoSchema: z.ZodType<ShareInfo> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    type: d.type,
  }));

export const unmarshalSharedDataObjectSchema: z.ZodType<SharedDataObject> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    data_object_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    dataObjectType: d.data_object_type,
  }));

export const unmarshalTokenDetailSchema: z.ZodType<TokenDetail> = z
  .object({
    shareCredentialsVersion: z
      .number()
      .int()
      .nullish()
      .transform(v => v ?? undefined),
    bearerToken: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    endpoint: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expirationTime: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    shareCredentialsVersion: d.shareCredentialsVersion,
    bearerToken: d.bearerToken,
    endpoint: d.endpoint,
    expirationTime: d.expirationTime,
  }));

export const unmarshalTokenInfoSchema: z.ZodType<TokenInfo> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    created_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    created_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    activation_url: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    expiration_time: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_at: z
      .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
      .transform(v => BigInt(v))
      .nullish()
      .transform(v => v ?? undefined),
    updated_by: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    id: d.id,
    createdAt: d.created_at,
    createdBy: d.created_by,
    activationUrl: d.activation_url,
    expirationTime: d.expiration_time,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
  }));

export const unmarshalUpdateExchangeFilterRequestSchema: z.ZodType<UpdateExchangeFilterRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      filter: z
        .lazy(() => unmarshalExchangeFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      filter: d.filter,
    }));

export const unmarshalUpdateExchangeFilterResponseSchema: z.ZodType<UpdateExchangeFilterResponse> =
  z
    .object({
      filter: z
        .lazy(() => unmarshalExchangeFilterSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      filter: d.filter,
    }));

export const unmarshalUpdateExchangeRequestSchema: z.ZodType<UpdateExchangeRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      exchange: z
        .lazy(() => unmarshalExchangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      exchange: d.exchange,
    }));

export const unmarshalUpdateExchangeResponseSchema: z.ZodType<UpdateExchangeResponse> =
  z
    .object({
      exchange: z
        .lazy(() => unmarshalExchangeSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      exchange: d.exchange,
    }));

export const unmarshalUpdateInstallationRequestSchema: z.ZodType<UpdateInstallationRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      installation_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      installation: z
        .lazy(() => unmarshalInstallationDetailSchema)
        .nullish()
        .transform(v => v ?? undefined),
      rotate_token: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      installationId: d.installation_id,
      installation: d.installation,
      rotateToken: d.rotate_token,
    }));

export const unmarshalUpdateInstallationResponseSchema: z.ZodType<UpdateInstallationResponse> =
  z
    .object({
      installation: z
        .lazy(() => unmarshalInstallationDetailSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      installation: d.installation,
    }));

export const unmarshalUpdateListingRequestSchema: z.ZodType<UpdateListingRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      listing: z
        .lazy(() => unmarshalListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      listing: d.listing,
    }));

export const unmarshalUpdateListingResponseSchema: z.ZodType<UpdateListingResponse> =
  z
    .object({
      listing: z
        .lazy(() => unmarshalListingSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listing: d.listing,
    }));

export const unmarshalUpdatePersonalizationRequestStatusRequestSchema: z.ZodType<UpdatePersonalizationRequestStatusRequest> =
  z
    .object({
      listing_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      request_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      status: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      reason: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      share: z
        .lazy(() => unmarshalShareInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      listingId: d.listing_id,
      requestId: d.request_id,
      status: d.status,
      reason: d.reason,
      share: d.share,
    }));

export const unmarshalUpdatePersonalizationRequestStatusResponseSchema: z.ZodType<UpdatePersonalizationRequestStatusResponse> =
  z
    .object({
      request: z
        .lazy(() => unmarshalPersonalizationRequestSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      request: d.request,
    }));

export const unmarshalUpdateProviderAnalyticsDashboardRequestSchema: z.ZodType<UpdateProviderAnalyticsDashboardRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      version: d.version,
    }));

export const unmarshalUpdateProviderAnalyticsDashboardResponseSchema: z.ZodType<UpdateProviderAnalyticsDashboardResponse> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      version: z
        .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
        .transform(v => BigInt(v))
        .nullish()
        .transform(v => v ?? undefined),
      dashboard_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      version: d.version,
      dashboardId: d.dashboard_id,
    }));

export const unmarshalUpdateProviderRequestSchema: z.ZodType<UpdateProviderRequest> =
  z
    .object({
      id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      provider: z
        .lazy(() => unmarshalProviderInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      id: d.id,
      provider: d.provider,
    }));

export const unmarshalUpdateProviderResponseSchema: z.ZodType<UpdateProviderResponse> =
  z
    .object({
      provider: z
        .lazy(() => unmarshalProviderInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      provider: d.provider,
    }));

export const marshalAddExchangeForListingRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    exchangeId: z.string().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    exchange_id: d.exchangeId,
  }));

export const marshalAddExchangeForListingResponseSchema: z.ZodType = z
  .object({
    exchangeForListing: z.lazy(() => marshalExchangeListingSchema).optional(),
  })
  .transform(d => ({
    exchange_for_listing: d.exchangeForListing,
  }));

export const marshalBatchGetListingsRequestSchema: z.ZodType = z
  .object({
    ids: z.array(z.string()).optional(),
  })
  .transform(d => ({
    ids: d.ids,
  }));

export const marshalBatchGetListingsResponseSchema: z.ZodType = z
  .object({
    listings: z.array(z.lazy(() => marshalListingSchema)).optional(),
  })
  .transform(d => ({
    listings: d.listings,
  }));

export const marshalBatchGetProvidersRequestSchema: z.ZodType = z
  .object({
    ids: z.array(z.string()).optional(),
  })
  .transform(d => ({
    ids: d.ids,
  }));

export const marshalBatchGetProvidersResponseSchema: z.ZodType = z
  .object({
    providers: z.array(z.lazy(() => marshalProviderInfoSchema)).optional(),
  })
  .transform(d => ({
    providers: d.providers,
  }));

export const marshalConsumerTermsSchema: z.ZodType = z
  .object({
    version: z.string().optional(),
  })
  .transform(d => ({
    version: d.version,
  }));

export const marshalContactInfoSchema: z.ZodType = z
  .object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    email: z.string().optional(),
    company: z.string().optional(),
  })
  .transform(d => ({
    first_name: d.firstName,
    last_name: d.lastName,
    email: d.email,
    company: d.company,
  }));

export const marshalCreateExchangeFilterRequestSchema: z.ZodType = z
  .object({
    filter: z.lazy(() => marshalExchangeFilterSchema).optional(),
  })
  .transform(d => ({
    filter: d.filter,
  }));

export const marshalCreateExchangeFilterResponseSchema: z.ZodType = z
  .object({
    filterId: z.string().optional(),
  })
  .transform(d => ({
    filter_id: d.filterId,
  }));

export const marshalCreateExchangeRequestSchema: z.ZodType = z
  .object({
    exchange: z.lazy(() => marshalExchangeSchema).optional(),
  })
  .transform(d => ({
    exchange: d.exchange,
  }));

export const marshalCreateExchangeResponseSchema: z.ZodType = z
  .object({
    exchangeId: z.string().optional(),
  })
  .transform(d => ({
    exchange_id: d.exchangeId,
  }));

export const marshalCreateFileRequestSchema: z.ZodType = z
  .object({
    fileParent: z.lazy(() => marshalFileParentSchema).optional(),
    marketplaceFileType: z.string().optional(),
    mimeType: z.string().optional(),
    displayName: z.string().optional(),
  })
  .transform(d => ({
    file_parent: d.fileParent,
    marketplace_file_type: d.marketplaceFileType,
    mime_type: d.mimeType,
    display_name: d.displayName,
  }));

export const marshalCreateFileResponseSchema: z.ZodType = z
  .object({
    uploadUrl: z.string().optional(),
    fileInfo: z.lazy(() => marshalFileInfoSchema).optional(),
  })
  .transform(d => ({
    upload_url: d.uploadUrl,
    file_info: d.fileInfo,
  }));

export const marshalCreateInstallationRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    shareName: z.string().optional(),
    catalogName: z.string().optional(),
    repoDetail: z.lazy(() => marshalRepoInstallationSchema).optional(),
    recipientType: z.string().optional(),
    acceptedConsumerTerms: z.lazy(() => marshalConsumerTermsSchema).optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    share_name: d.shareName,
    catalog_name: d.catalogName,
    repo_detail: d.repoDetail,
    recipient_type: d.recipientType,
    accepted_consumer_terms: d.acceptedConsumerTerms,
  }));

export const marshalCreateInstallationResponseSchema: z.ZodType = z
  .object({
    installation: z.lazy(() => marshalInstallationDetailSchema).optional(),
  })
  .transform(d => ({
    installation: d.installation,
  }));

export const marshalCreateListingRequestSchema: z.ZodType = z
  .object({
    listing: z.lazy(() => marshalListingSchema).optional(),
  })
  .transform(d => ({
    listing: d.listing,
  }));

export const marshalCreateListingResponseSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
  }));

export const marshalCreatePersonalizationRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    comment: z.string().optional(),
    intendedUse: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    company: z.string().optional(),
    isFromLighthouse: z.boolean().optional(),
    recipientType: z.string().optional(),
    acceptedConsumerTerms: z.lazy(() => marshalConsumerTermsSchema).optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    comment: d.comment,
    intended_use: d.intendedUse,
    first_name: d.firstName,
    last_name: d.lastName,
    company: d.company,
    is_from_lighthouse: d.isFromLighthouse,
    recipient_type: d.recipientType,
    accepted_consumer_terms: d.acceptedConsumerTerms,
  }));

export const marshalCreatePersonalizationResponseSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalCreateProviderAnalyticsDashboardRequestSchema: z.ZodType =
  z.object({});

export const marshalCreateProviderAnalyticsDashboardResponseSchema: z.ZodType =
  z
    .object({
      id: z.string().optional(),
    })
    .transform(d => ({
      id: d.id,
    }));

export const marshalCreateProviderRequestSchema: z.ZodType = z
  .object({
    provider: z.lazy(() => marshalProviderInfoSchema).optional(),
  })
  .transform(d => ({
    provider: d.provider,
  }));

export const marshalCreateProviderResponseSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDataRefreshInfoSchema: z.ZodType = z
  .object({
    interval: z.bigint().optional(),
    unit: z.string().optional(),
  })
  .transform(d => ({
    interval: d.interval,
    unit: d.unit,
  }));

export const marshalDeleteExchangeFilterRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteExchangeFilterResponseSchema: z.ZodType = z.object(
  {}
);

export const marshalDeleteExchangeRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteExchangeResponseSchema: z.ZodType = z.object({});

export const marshalDeleteFileRequestSchema: z.ZodType = z
  .object({
    fileId: z.string().optional(),
  })
  .transform(d => ({
    file_id: d.fileId,
  }));

export const marshalDeleteFileResponseSchema: z.ZodType = z.object({});

export const marshalDeleteInstallationRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    installationId: z.string().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    installation_id: d.installationId,
  }));

export const marshalDeleteInstallationResponseSchema: z.ZodType = z.object({});

export const marshalDeleteListingRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteListingResponseSchema: z.ZodType = z.object({});

export const marshalDeleteProviderRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalDeleteProviderResponseSchema: z.ZodType = z.object({});

export const marshalExchangeSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    name: z.string().optional(),
    comment: z.string().optional(),
    filters: z.array(z.lazy(() => marshalExchangeFilterSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    linkedListings: z
      .array(z.lazy(() => marshalExchangeListingSchema))
      .optional(),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    comment: d.comment,
    filters: d.filters,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    linked_listings: d.linkedListings,
  }));

export const marshalExchangeFilterSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    exchangeId: z.string().optional(),
    filterValue: z.string().optional(),
    name: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    filterType: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    exchange_id: d.exchangeId,
    filter_value: d.filterValue,
    name: d.name,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    filter_type: d.filterType,
  }));

export const marshalExchangeListingSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    exchangeId: z.string().optional(),
    exchangeName: z.string().optional(),
    listingId: z.string().optional(),
    listingName: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    exchange_id: d.exchangeId,
    exchange_name: d.exchangeName,
    listing_id: d.listingId,
    listing_name: d.listingName,
    created_at: d.createdAt,
    created_by: d.createdBy,
  }));

export const marshalFileInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    marketplaceFileType: z.string().optional(),
    fileParent: z.lazy(() => marshalFileParentSchema).optional(),
    mimeType: z.string().optional(),
    downloadLink: z.string().optional(),
    createdAt: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    displayName: z.string().optional(),
    status: z.string().optional(),
    statusMessage: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    marketplace_file_type: d.marketplaceFileType,
    file_parent: d.fileParent,
    mime_type: d.mimeType,
    download_link: d.downloadLink,
    created_at: d.createdAt,
    updated_at: d.updatedAt,
    display_name: d.displayName,
    status: d.status,
    status_message: d.statusMessage,
  }));

export const marshalFileParentSchema: z.ZodType = z
  .object({
    parentId: z.string().optional(),
    fileParentType: z.string().optional(),
  })
  .transform(d => ({
    parent_id: d.parentId,
    file_parent_type: d.fileParentType,
  }));

export const marshalGetAllPersonalizationRequestsForConsumerResponseSchema: z.ZodType =
  z
    .object({
      personalizationRequests: z
        .array(z.lazy(() => marshalPersonalizationRequestSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      personalization_requests: d.personalizationRequests,
      next_page_token: d.nextPageToken,
    }));

export const marshalGetExchangeRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetExchangeResponseSchema: z.ZodType = z
  .object({
    exchange: z.lazy(() => marshalExchangeSchema).optional(),
  })
  .transform(d => ({
    exchange: d.exchange,
  }));

export const marshalGetFileRequestSchema: z.ZodType = z
  .object({
    fileId: z.string().optional(),
  })
  .transform(d => ({
    file_id: d.fileId,
  }));

export const marshalGetFileResponseSchema: z.ZodType = z
  .object({
    fileInfo: z.lazy(() => marshalFileInfoSchema).optional(),
  })
  .transform(d => ({
    file_info: d.fileInfo,
  }));

export const marshalGetInstallationDetailsRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalGetLatestVersionProviderAnalyticsDashboardRequestSchema: z.ZodType =
  z.object({});

export const marshalGetLatestVersionProviderAnalyticsDashboardResponseSchema: z.ZodType =
  z
    .object({
      version: z.bigint().optional(),
    })
    .transform(d => ({
      version: d.version,
    }));

export const marshalGetListingContentMetadataRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalGetListingContentMetadataResponseSchema: z.ZodType = z
  .object({
    sharedDataObjects: z
      .array(z.lazy(() => marshalSharedDataObjectSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    shared_data_objects: d.sharedDataObjects,
    next_page_token: d.nextPageToken,
  }));

export const marshalGetListingRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetListingResponseSchema: z.ZodType = z
  .object({
    listing: z.lazy(() => marshalListingSchema).optional(),
  })
  .transform(d => ({
    listing: d.listing,
  }));

export const marshalGetListingsResponseSchema: z.ZodType = z
  .object({
    listings: z.array(z.lazy(() => marshalListingSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    listings: d.listings,
    next_page_token: d.nextPageToken,
  }));

export const marshalGetPersonalizationRequestsForConsumerRequestSchema: z.ZodType =
  z
    .object({
      listingId: z.string().optional(),
    })
    .transform(d => ({
      listing_id: d.listingId,
    }));

export const marshalGetPersonalizationRequestsForConsumerResponseSchema: z.ZodType =
  z
    .object({
      personalizationRequests: z
        .array(z.lazy(() => marshalPersonalizationRequestSchema))
        .optional(),
    })
    .transform(d => ({
      personalization_requests: d.personalizationRequests,
    }));

export const marshalGetPersonalizationRequestsForProviderRequestSchema: z.ZodType =
  z
    .object({
      pageToken: z.string().optional(),
      pageSize: z.number().int().optional(),
    })
    .transform(d => ({
      page_token: d.pageToken,
      page_size: d.pageSize,
    }));

export const marshalGetPersonalizationRequestsForProviderResponseSchema: z.ZodType =
  z
    .object({
      personalizationRequests: z
        .array(z.lazy(() => marshalPersonalizationRequestSchema))
        .optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      personalization_requests: d.personalizationRequests,
      next_page_token: d.nextPageToken,
    }));

export const marshalGetProviderRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetProviderResponseSchema: z.ZodType = z
  .object({
    provider: z.lazy(() => marshalProviderInfoSchema).optional(),
  })
  .transform(d => ({
    provider: d.provider,
  }));

export const marshalGetPublishedListingForConsumerRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetPublishedListingForConsumerResponseSchema: z.ZodType = z
  .object({
    listing: z.lazy(() => marshalListingSchema).optional(),
  })
  .transform(d => ({
    listing: d.listing,
  }));

export const marshalGetPublishedListingsForConsumerResponseSchema: z.ZodType = z
  .object({
    listings: z.array(z.lazy(() => marshalListingSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    listings: d.listings,
    next_page_token: d.nextPageToken,
  }));

export const marshalGetPublishedProviderForConsumerRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalGetPublishedProviderForConsumerResponseSchema: z.ZodType = z
  .object({
    provider: z.lazy(() => marshalProviderInfoSchema).optional(),
  })
  .transform(d => ({
    provider: d.provider,
  }));

export const marshalInstallationDetailSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    listingId: z.string().optional(),
    shareName: z.string().optional(),
    catalogName: z.string().optional(),
    installedOn: z.bigint().optional(),
    status: z.string().optional(),
    errorMessage: z.string().optional(),
    listingName: z.string().optional(),
    repoName: z.string().optional(),
    repoPath: z.string().optional(),
    recipientType: z.string().optional(),
    tokens: z.array(z.lazy(() => marshalTokenInfoSchema)).optional(),
    tokenDetail: z.lazy(() => marshalTokenDetailSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    listing_id: d.listingId,
    share_name: d.shareName,
    catalog_name: d.catalogName,
    installed_on: d.installedOn,
    status: d.status,
    error_message: d.errorMessage,
    listing_name: d.listingName,
    repo_name: d.repoName,
    repo_path: d.repoPath,
    recipient_type: d.recipientType,
    tokens: d.tokens,
    token_detail: d.tokenDetail,
  }));

export const marshalListAllInstallationsResponseSchema: z.ZodType = z
  .object({
    installations: z
      .array(z.lazy(() => marshalInstallationDetailSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    installations: d.installations,
    next_page_token: d.nextPageToken,
  }));

export const marshalListExchangeFiltersRequestSchema: z.ZodType = z
  .object({
    exchangeId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    exchange_id: d.exchangeId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListExchangeFiltersResponseSchema: z.ZodType = z
  .object({
    filters: z.array(z.lazy(() => marshalExchangeFilterSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    filters: d.filters,
    next_page_token: d.nextPageToken,
  }));

export const marshalListExchangesForListingRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListExchangesForListingResponseSchema: z.ZodType = z
  .object({
    exchangeListing: z
      .array(z.lazy(() => marshalExchangeListingSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    exchange_listing: d.exchangeListing,
    next_page_token: d.nextPageToken,
  }));

export const marshalListExchangesRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListExchangesResponseSchema: z.ZodType = z
  .object({
    exchanges: z.array(z.lazy(() => marshalExchangeSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    exchanges: d.exchanges,
    next_page_token: d.nextPageToken,
  }));

export const marshalListFilesRequestSchema: z.ZodType = z
  .object({
    fileParent: z.lazy(() => marshalFileParentSchema).optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    file_parent: d.fileParent,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListFilesResponseSchema: z.ZodType = z
  .object({
    fileInfos: z.array(z.lazy(() => marshalFileInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    file_infos: d.fileInfos,
    next_page_token: d.nextPageToken,
  }));

export const marshalListFulfillmentsResponseSchema: z.ZodType = z
  .object({
    fulfillments: z
      .array(z.lazy(() => marshalListingFulfillmentSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    fulfillments: d.fulfillments,
    next_page_token: d.nextPageToken,
  }));

export const marshalListInstallationsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListInstallationsResponseSchema: z.ZodType = z
  .object({
    installations: z
      .array(z.lazy(() => marshalInstallationDetailSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    installations: d.installations,
    next_page_token: d.nextPageToken,
  }));

export const marshalListListingFulfillmentsRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListListingsForExchangeRequestSchema: z.ZodType = z
  .object({
    exchangeId: z.string().optional(),
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    exchange_id: d.exchangeId,
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListListingsForExchangeResponseSchema: z.ZodType = z
  .object({
    exchangeListings: z
      .array(z.lazy(() => marshalExchangeListingSchema))
      .optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    exchange_listings: d.exchangeListings,
    next_page_token: d.nextPageToken,
  }));

export const marshalListListingsRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListPersonalizationRequestsForConsumerRequestSchema: z.ZodType =
  z
    .object({
      pageToken: z.string().optional(),
      pageSize: z.number().int().optional(),
    })
    .transform(d => ({
      page_token: d.pageToken,
      page_size: d.pageSize,
    }));

export const marshalListProviderAnalyticsDashboardRequestSchema: z.ZodType =
  z.object({});

export const marshalListProviderAnalyticsDashboardResponseSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    version: z.bigint().optional(),
    dashboardId: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    version: d.version,
    dashboard_id: d.dashboardId,
  }));

export const marshalListProvidersRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
  }));

export const marshalListProvidersResponseSchema: z.ZodType = z
  .object({
    providers: z.array(z.lazy(() => marshalProviderInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    providers: d.providers,
    next_page_token: d.nextPageToken,
  }));

export const marshalListPublishedListingsForConsumerRequestSchema: z.ZodType = z
  .object({
    pageToken: z.string().optional(),
    pageSize: z.number().int().optional(),
    assets: z.array(z.string()).optional(),
    categories: z.array(z.string()).optional(),
    tags: z.lazy(() => marshalListingTagSchema).optional(),
    isFree: z.boolean().optional(),
    isPrivateExchange: z.boolean().optional(),
    isStaffPick: z.boolean().optional(),
    providerIds: z.array(z.string()).optional(),
  })
  .transform(d => ({
    page_token: d.pageToken,
    page_size: d.pageSize,
    assets: d.assets,
    categories: d.categories,
    tags: d.tags,
    is_free: d.isFree,
    is_private_exchange: d.isPrivateExchange,
    is_staff_pick: d.isStaffPick,
    provider_ids: d.providerIds,
  }));

export const marshalListPublishedProvidersForConsumerRequestSchema: z.ZodType =
  z
    .object({
      pageToken: z.string().optional(),
      pageSize: z.number().int().optional(),
      isFeatured: z.boolean().optional(),
    })
    .transform(d => ({
      page_token: d.pageToken,
      page_size: d.pageSize,
      is_featured: d.isFeatured,
    }));

export const marshalListPublishedProvidersForConsumerResponseSchema: z.ZodType =
  z
    .object({
      providers: z.array(z.lazy(() => marshalProviderInfoSchema)).optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      providers: d.providers,
      next_page_token: d.nextPageToken,
    }));

export const marshalListingSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    summary: z.lazy(() => marshalListingSummarySchema).optional(),
    detail: z.lazy(() => marshalListingDetailSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    summary: d.summary,
    detail: d.detail,
  }));

export const marshalListingDetailSchema: z.ZodType = z
  .object({
    description: z.string().optional(),
    termsOfService: z.string().optional(),
    documentationLink: z.string().optional(),
    supportLink: z.string().optional(),
    fileIds: z.array(z.string()).optional(),
    privacyPolicyLink: z.string().optional(),
    embeddedNotebookFileInfos: z
      .array(z.lazy(() => marshalFileInfoSchema))
      .optional(),
    geographicalCoverage: z.string().optional(),
    cost: z.string().optional(),
    pricingModel: z.string().optional(),
    updateFrequency: z.lazy(() => marshalDataRefreshInfoSchema).optional(),
    collectionGranularity: z
      .lazy(() => marshalDataRefreshInfoSchema)
      .optional(),
    collectionDateStart: z.bigint().optional(),
    collectionDateEnd: z.bigint().optional(),
    dataSource: z.string().optional(),
    size: z.number().optional(),
    assets: z.array(z.string()).optional(),
    license: z.string().optional(),
    tags: z.array(z.lazy(() => marshalListingTagSchema)).optional(),
  })
  .transform(d => ({
    description: d.description,
    terms_of_service: d.termsOfService,
    documentation_link: d.documentationLink,
    support_link: d.supportLink,
    file_ids: d.fileIds,
    privacy_policy_link: d.privacyPolicyLink,
    embedded_notebook_file_infos: d.embeddedNotebookFileInfos,
    geographical_coverage: d.geographicalCoverage,
    cost: d.cost,
    pricing_model: d.pricingModel,
    update_frequency: d.updateFrequency,
    collection_granularity: d.collectionGranularity,
    collection_date_start: d.collectionDateStart,
    collection_date_end: d.collectionDateEnd,
    data_source: d.dataSource,
    size: d.size,
    assets: d.assets,
    license: d.license,
    tags: d.tags,
  }));

export const marshalListingFulfillmentSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    fulfillmentType: z.string().optional(),
    shareInfo: z.lazy(() => marshalShareInfoSchema).optional(),
    repoInfo: z.lazy(() => marshalRepoInfoSchema).optional(),
    recipientType: z.string().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    fulfillment_type: d.fulfillmentType,
    share_info: d.shareInfo,
    repo_info: d.repoInfo,
    recipient_type: d.recipientType,
  }));

export const marshalListingSettingSchema: z.ZodType = z
  .object({
    visibility: z.string().optional(),
  })
  .transform(d => ({
    visibility: d.visibility,
  }));

export const marshalListingSummarySchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    subtitle: z.string().optional(),
    status: z.string().optional(),
    share: z.lazy(() => marshalShareInfoSchema).optional(),
    providerRegion: z.lazy(() => marshalRegionInfoSchema).optional(),
    setting: z.lazy(() => marshalListingSettingSchema).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    publishedAt: z.bigint().optional(),
    publishedBy: z.string().optional(),
    categories: z.array(z.string()).optional(),
    listingType: z.string().optional(),
    createdById: z.bigint().optional(),
    updatedById: z.bigint().optional(),
    providerId: z.string().optional(),
    exchangeIds: z.array(z.string()).optional(),
    gitRepo: z.lazy(() => marshalRepoInfoSchema).optional(),
  })
  .transform(d => ({
    name: d.name,
    subtitle: d.subtitle,
    status: d.status,
    share: d.share,
    provider_region: d.providerRegion,
    setting: d.setting,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    published_at: d.publishedAt,
    published_by: d.publishedBy,
    categories: d.categories,
    listingType: d.listingType,
    created_by_id: d.createdById,
    updated_by_id: d.updatedById,
    provider_id: d.providerId,
    exchange_ids: d.exchangeIds,
    git_repo: d.gitRepo,
  }));

export const marshalListingTagSchema: z.ZodType = z
  .object({
    tagName: z.string().optional(),
    tagValues: z.array(z.string()).optional(),
  })
  .transform(d => ({
    tag_name: d.tagName,
    tag_values: d.tagValues,
  }));

export const marshalPersonalizationRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    consumerRegion: z.lazy(() => marshalRegionInfoSchema).optional(),
    contactInfo: z.lazy(() => marshalContactInfoSchema).optional(),
    comment: z.string().optional(),
    intendedUse: z.string().optional(),
    status: z.string().optional(),
    statusMessage: z.string().optional(),
    share: z.lazy(() => marshalShareInfoSchema).optional(),
    createdAt: z.bigint().optional(),
    listingId: z.string().optional(),
    updatedAt: z.bigint().optional(),
    metastoreId: z.string().optional(),
    listingName: z.string().optional(),
    isFromLighthouse: z.boolean().optional(),
    providerId: z.string().optional(),
    recipientType: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    consumer_region: d.consumerRegion,
    contact_info: d.contactInfo,
    comment: d.comment,
    intended_use: d.intendedUse,
    status: d.status,
    status_message: d.statusMessage,
    share: d.share,
    created_at: d.createdAt,
    listing_id: d.listingId,
    updated_at: d.updatedAt,
    metastore_id: d.metastoreId,
    listing_name: d.listingName,
    is_from_lighthouse: d.isFromLighthouse,
    provider_id: d.providerId,
    recipient_type: d.recipientType,
  }));

export const marshalProviderInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    name: z.string().optional(),
    description: z.string().optional(),
    iconFilePath: z.string().optional(),
    businessContactEmail: z.string().optional(),
    supportContactEmail: z.string().optional(),
    isFeatured: z.boolean().optional(),
    publishedBy: z.string().optional(),
    companyWebsiteLink: z.string().optional(),
    iconFileId: z.string().optional(),
    termOfServiceLink: z.string().optional(),
    privacyPolicyLink: z.string().optional(),
    darkModeIconFileId: z.string().optional(),
    darkModeIconFilePath: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    name: d.name,
    description: d.description,
    icon_file_path: d.iconFilePath,
    business_contact_email: d.businessContactEmail,
    support_contact_email: d.supportContactEmail,
    is_featured: d.isFeatured,
    published_by: d.publishedBy,
    company_website_link: d.companyWebsiteLink,
    icon_file_id: d.iconFileId,
    term_of_service_link: d.termOfServiceLink,
    privacy_policy_link: d.privacyPolicyLink,
    dark_mode_icon_file_id: d.darkModeIconFileId,
    dark_mode_icon_file_path: d.darkModeIconFilePath,
  }));

export const marshalRegionInfoSchema: z.ZodType = z
  .object({
    cloud: z.string().optional(),
    region: z.string().optional(),
  })
  .transform(d => ({
    cloud: d.cloud,
    region: d.region,
  }));

export const marshalRemoveExchangeForListingRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
  }));

export const marshalRemoveExchangeForListingResponseSchema: z.ZodType =
  z.object({});

export const marshalRepoInfoSchema: z.ZodType = z
  .object({
    gitRepoUrl: z.string().optional(),
  })
  .transform(d => ({
    git_repo_url: d.gitRepoUrl,
  }));

export const marshalRepoInstallationSchema: z.ZodType = z
  .object({
    repoName: z.string().optional(),
    repoPath: z.string().optional(),
  })
  .transform(d => ({
    repo_name: d.repoName,
    repo_path: d.repoPath,
  }));

export const marshalSearchPublishedListingsForConsumerRequestSchema: z.ZodType =
  z
    .object({
      query: z.string().optional(),
      isFree: z.boolean().optional(),
      isPrivateExchange: z.boolean().optional(),
      providerIds: z.array(z.string()).optional(),
      categories: z.array(z.string()).optional(),
      assets: z.array(z.string()).optional(),
      pageToken: z.string().optional(),
      pageSize: z.number().int().optional(),
    })
    .transform(d => ({
      query: d.query,
      is_free: d.isFree,
      is_private_exchange: d.isPrivateExchange,
      provider_ids: d.providerIds,
      categories: d.categories,
      assets: d.assets,
      page_token: d.pageToken,
      page_size: d.pageSize,
    }));

export const marshalSearchPublishedListingsForConsumerResponseSchema: z.ZodType =
  z
    .object({
      listings: z.array(z.lazy(() => marshalListingSchema)).optional(),
      nextPageToken: z.string().optional(),
    })
    .transform(d => ({
      listings: d.listings,
      next_page_token: d.nextPageToken,
    }));

export const marshalShareInfoSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    type: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    type: d.type,
  }));

export const marshalSharedDataObjectSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    dataObjectType: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    data_object_type: d.dataObjectType,
  }));

export const marshalTokenDetailSchema: z.ZodType = z
  .object({
    shareCredentialsVersion: z.number().int().optional(),
    bearerToken: z.string().optional(),
    endpoint: z.string().optional(),
    expirationTime: z.string().optional(),
  })
  .transform(d => ({
    shareCredentialsVersion: d.shareCredentialsVersion,
    bearerToken: d.bearerToken,
    endpoint: d.endpoint,
    expirationTime: d.expirationTime,
  }));

export const marshalTokenInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    activationUrl: z.string().optional(),
    expirationTime: z.bigint().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
  })
  .transform(d => ({
    id: d.id,
    created_at: d.createdAt,
    created_by: d.createdBy,
    activation_url: d.activationUrl,
    expiration_time: d.expirationTime,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
  }));

export const marshalUpdateExchangeFilterRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    filter: z.lazy(() => marshalExchangeFilterSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    filter: d.filter,
  }));

export const marshalUpdateExchangeFilterResponseSchema: z.ZodType = z
  .object({
    filter: z.lazy(() => marshalExchangeFilterSchema).optional(),
  })
  .transform(d => ({
    filter: d.filter,
  }));

export const marshalUpdateExchangeRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    exchange: z.lazy(() => marshalExchangeSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    exchange: d.exchange,
  }));

export const marshalUpdateExchangeResponseSchema: z.ZodType = z
  .object({
    exchange: z.lazy(() => marshalExchangeSchema).optional(),
  })
  .transform(d => ({
    exchange: d.exchange,
  }));

export const marshalUpdateInstallationRequestSchema: z.ZodType = z
  .object({
    listingId: z.string().optional(),
    installationId: z.string().optional(),
    installation: z.lazy(() => marshalInstallationDetailSchema).optional(),
    rotateToken: z.boolean().optional(),
  })
  .transform(d => ({
    listing_id: d.listingId,
    installation_id: d.installationId,
    installation: d.installation,
    rotate_token: d.rotateToken,
  }));

export const marshalUpdateInstallationResponseSchema: z.ZodType = z
  .object({
    installation: z.lazy(() => marshalInstallationDetailSchema).optional(),
  })
  .transform(d => ({
    installation: d.installation,
  }));

export const marshalUpdateListingRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    listing: z.lazy(() => marshalListingSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    listing: d.listing,
  }));

export const marshalUpdateListingResponseSchema: z.ZodType = z
  .object({
    listing: z.lazy(() => marshalListingSchema).optional(),
  })
  .transform(d => ({
    listing: d.listing,
  }));

export const marshalUpdatePersonalizationRequestStatusRequestSchema: z.ZodType =
  z
    .object({
      listingId: z.string().optional(),
      requestId: z.string().optional(),
      status: z.string().optional(),
      reason: z.string().optional(),
      share: z.lazy(() => marshalShareInfoSchema).optional(),
    })
    .transform(d => ({
      listing_id: d.listingId,
      request_id: d.requestId,
      status: d.status,
      reason: d.reason,
      share: d.share,
    }));

export const marshalUpdatePersonalizationRequestStatusResponseSchema: z.ZodType =
  z
    .object({
      request: z.lazy(() => marshalPersonalizationRequestSchema).optional(),
    })
    .transform(d => ({
      request: d.request,
    }));

export const marshalUpdateProviderAnalyticsDashboardRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    version: z.bigint().optional(),
  })
  .transform(d => ({
    id: d.id,
    version: d.version,
  }));

export const marshalUpdateProviderAnalyticsDashboardResponseSchema: z.ZodType =
  z
    .object({
      id: z.string().optional(),
      version: z.bigint().optional(),
      dashboardId: z.string().optional(),
    })
    .transform(d => ({
      id: d.id,
      version: d.version,
      dashboard_id: d.dashboardId,
    }));

export const marshalUpdateProviderRequestSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    provider: z.lazy(() => marshalProviderInfoSchema).optional(),
  })
  .transform(d => ({
    id: d.id,
    provider: d.provider,
  }));

export const marshalUpdateProviderResponseSchema: z.ZodType = z
  .object({
    provider: z.lazy(() => marshalProviderInfoSchema).optional(),
  })
  .transform(d => ({
    provider: d.provider,
  }));

/** Converts AddExchangeForListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddExchangeForListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: AddExchangeForListingRequest): string =>
    jsonBigint.stringify(
      marshalAddExchangeForListingRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddExchangeForListingRequest =>
    unmarshalAddExchangeForListingRequestSchema.parse(parseJson(json)),
};

/** Converts AddExchangeForListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const AddExchangeForListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: AddExchangeForListingResponse): string =>
    jsonBigint.stringify(
      marshalAddExchangeForListingResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): AddExchangeForListingResponse =>
    unmarshalAddExchangeForListingResponseSchema.parse(parseJson(json)),
};

/** Converts BatchGetListingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchGetListingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchGetListingsRequest): string =>
    jsonBigint.stringify(marshalBatchGetListingsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchGetListingsRequest =>
    unmarshalBatchGetListingsRequestSchema.parse(parseJson(json)),
};

/** Converts BatchGetListingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchGetListingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchGetListingsResponse): string =>
    jsonBigint.stringify(marshalBatchGetListingsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchGetListingsResponse =>
    unmarshalBatchGetListingsResponseSchema.parse(parseJson(json)),
};

/** Converts BatchGetProvidersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchGetProvidersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchGetProvidersRequest): string =>
    jsonBigint.stringify(marshalBatchGetProvidersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchGetProvidersRequest =>
    unmarshalBatchGetProvidersRequestSchema.parse(parseJson(json)),
};

/** Converts BatchGetProvidersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const BatchGetProvidersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: BatchGetProvidersResponse): string =>
    jsonBigint.stringify(marshalBatchGetProvidersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): BatchGetProvidersResponse =>
    unmarshalBatchGetProvidersResponseSchema.parse(parseJson(json)),
};

/** Converts ConsumerTerms messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ConsumerTerms = {
  /** Returns the JSON of the message. */
  toJson: (message: ConsumerTerms): string =>
    jsonBigint.stringify(marshalConsumerTermsSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ConsumerTerms =>
    unmarshalConsumerTermsSchema.parse(parseJson(json)),
};

/** Converts ContactInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ContactInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ContactInfo): string =>
    jsonBigint.stringify(marshalContactInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ContactInfo =>
    unmarshalContactInfoSchema.parse(parseJson(json)),
};

/** Converts CreateExchangeFilterRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExchangeFilterRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExchangeFilterRequest): string =>
    jsonBigint.stringify(
      marshalCreateExchangeFilterRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExchangeFilterRequest =>
    unmarshalCreateExchangeFilterRequestSchema.parse(parseJson(json)),
};

/** Converts CreateExchangeFilterResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExchangeFilterResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExchangeFilterResponse): string =>
    jsonBigint.stringify(
      marshalCreateExchangeFilterResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExchangeFilterResponse =>
    unmarshalCreateExchangeFilterResponseSchema.parse(parseJson(json)),
};

/** Converts CreateExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExchangeRequest): string =>
    jsonBigint.stringify(marshalCreateExchangeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExchangeRequest =>
    unmarshalCreateExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts CreateExchangeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateExchangeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateExchangeResponse): string =>
    jsonBigint.stringify(marshalCreateExchangeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateExchangeResponse =>
    unmarshalCreateExchangeResponseSchema.parse(parseJson(json)),
};

/** Converts CreateFileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFileRequest): string =>
    jsonBigint.stringify(marshalCreateFileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFileRequest =>
    unmarshalCreateFileRequestSchema.parse(parseJson(json)),
};

/** Converts CreateFileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateFileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateFileResponse): string =>
    jsonBigint.stringify(marshalCreateFileResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateFileResponse =>
    unmarshalCreateFileResponseSchema.parse(parseJson(json)),
};

/** Converts CreateInstallationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateInstallationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateInstallationRequest): string =>
    jsonBigint.stringify(marshalCreateInstallationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateInstallationRequest =>
    unmarshalCreateInstallationRequestSchema.parse(parseJson(json)),
};

/** Converts CreateInstallationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateInstallationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateInstallationResponse): string =>
    jsonBigint.stringify(
      marshalCreateInstallationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateInstallationResponse =>
    unmarshalCreateInstallationResponseSchema.parse(parseJson(json)),
};

/** Converts CreateListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateListingRequest): string =>
    jsonBigint.stringify(marshalCreateListingRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateListingRequest =>
    unmarshalCreateListingRequestSchema.parse(parseJson(json)),
};

/** Converts CreateListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateListingResponse): string =>
    jsonBigint.stringify(marshalCreateListingResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateListingResponse =>
    unmarshalCreateListingResponseSchema.parse(parseJson(json)),
};

/** Converts CreatePersonalizationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePersonalizationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePersonalizationRequest): string =>
    jsonBigint.stringify(
      marshalCreatePersonalizationRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePersonalizationRequest =>
    unmarshalCreatePersonalizationRequestSchema.parse(parseJson(json)),
};

/** Converts CreatePersonalizationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePersonalizationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePersonalizationResponse): string =>
    jsonBigint.stringify(
      marshalCreatePersonalizationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreatePersonalizationResponse =>
    unmarshalCreatePersonalizationResponseSchema.parse(parseJson(json)),
};

/** Converts CreateProviderAnalyticsDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateProviderAnalyticsDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateProviderAnalyticsDashboardRequest): string =>
    jsonBigint.stringify(
      marshalCreateProviderAnalyticsDashboardRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateProviderAnalyticsDashboardRequest =>
    unmarshalCreateProviderAnalyticsDashboardRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateProviderAnalyticsDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateProviderAnalyticsDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateProviderAnalyticsDashboardResponse): string =>
    jsonBigint.stringify(
      marshalCreateProviderAnalyticsDashboardResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateProviderAnalyticsDashboardResponse =>
    unmarshalCreateProviderAnalyticsDashboardResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts CreateProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateProviderRequest): string =>
    jsonBigint.stringify(marshalCreateProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateProviderRequest =>
    unmarshalCreateProviderRequestSchema.parse(parseJson(json)),
};

/** Converts CreateProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateProviderResponse): string =>
    jsonBigint.stringify(marshalCreateProviderResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateProviderResponse =>
    unmarshalCreateProviderResponseSchema.parse(parseJson(json)),
};

/** Converts DataRefreshInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DataRefreshInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: DataRefreshInfo): string =>
    jsonBigint.stringify(marshalDataRefreshInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DataRefreshInfo =>
    unmarshalDataRefreshInfoSchema.parse(parseJson(json)),
};

/** Converts DeleteExchangeFilterRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExchangeFilterRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExchangeFilterRequest): string =>
    jsonBigint.stringify(
      marshalDeleteExchangeFilterRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExchangeFilterRequest =>
    unmarshalDeleteExchangeFilterRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExchangeFilterResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExchangeFilterResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExchangeFilterResponse): string =>
    jsonBigint.stringify(
      marshalDeleteExchangeFilterResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExchangeFilterResponse =>
    unmarshalDeleteExchangeFilterResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExchangeRequest): string =>
    jsonBigint.stringify(marshalDeleteExchangeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExchangeRequest =>
    unmarshalDeleteExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteExchangeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteExchangeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteExchangeResponse): string =>
    jsonBigint.stringify(marshalDeleteExchangeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteExchangeResponse =>
    unmarshalDeleteExchangeResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteFileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFileRequest): string =>
    jsonBigint.stringify(marshalDeleteFileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFileRequest =>
    unmarshalDeleteFileRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteFileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteFileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteFileResponse): string =>
    jsonBigint.stringify(marshalDeleteFileResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteFileResponse =>
    unmarshalDeleteFileResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteInstallationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInstallationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInstallationRequest): string =>
    jsonBigint.stringify(marshalDeleteInstallationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInstallationRequest =>
    unmarshalDeleteInstallationRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteInstallationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteInstallationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteInstallationResponse): string =>
    jsonBigint.stringify(
      marshalDeleteInstallationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteInstallationResponse =>
    unmarshalDeleteInstallationResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteListingRequest): string =>
    jsonBigint.stringify(marshalDeleteListingRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteListingRequest =>
    unmarshalDeleteListingRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteListingResponse): string =>
    jsonBigint.stringify(marshalDeleteListingResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteListingResponse =>
    unmarshalDeleteListingResponseSchema.parse(parseJson(json)),
};

/** Converts DeleteProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteProviderRequest): string =>
    jsonBigint.stringify(marshalDeleteProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteProviderRequest =>
    unmarshalDeleteProviderRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteProviderResponse): string =>
    jsonBigint.stringify(marshalDeleteProviderResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteProviderResponse =>
    unmarshalDeleteProviderResponseSchema.parse(parseJson(json)),
};

/** Converts Exchange messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Exchange = {
  /** Returns the JSON of the message. */
  toJson: (message: Exchange): string =>
    jsonBigint.stringify(marshalExchangeSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Exchange =>
    unmarshalExchangeSchema.parse(parseJson(json)),
};

/** Converts ExchangeFilter messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExchangeFilter = {
  /** Returns the JSON of the message. */
  toJson: (message: ExchangeFilter): string =>
    jsonBigint.stringify(marshalExchangeFilterSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExchangeFilter =>
    unmarshalExchangeFilterSchema.parse(parseJson(json)),
};

/** Converts ExchangeListing messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ExchangeListing = {
  /** Returns the JSON of the message. */
  toJson: (message: ExchangeListing): string =>
    jsonBigint.stringify(marshalExchangeListingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ExchangeListing =>
    unmarshalExchangeListingSchema.parse(parseJson(json)),
};

/** Converts FileInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: FileInfo): string =>
    jsonBigint.stringify(marshalFileInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileInfo =>
    unmarshalFileInfoSchema.parse(parseJson(json)),
};

/** Converts FileParent messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FileParent = {
  /** Returns the JSON of the message. */
  toJson: (message: FileParent): string =>
    jsonBigint.stringify(marshalFileParentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): FileParent =>
    unmarshalFileParentSchema.parse(parseJson(json)),
};

/** Converts GetAllPersonalizationRequestsForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetAllPersonalizationRequestsForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetAllPersonalizationRequestsForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalGetAllPersonalizationRequestsForConsumerResponseSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetAllPersonalizationRequestsForConsumerResponse =>
    unmarshalGetAllPersonalizationRequestsForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExchangeRequest): string =>
    jsonBigint.stringify(marshalGetExchangeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExchangeRequest =>
    unmarshalGetExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts GetExchangeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetExchangeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetExchangeResponse): string =>
    jsonBigint.stringify(marshalGetExchangeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetExchangeResponse =>
    unmarshalGetExchangeResponseSchema.parse(parseJson(json)),
};

/** Converts GetFileRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFileRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFileRequest): string =>
    jsonBigint.stringify(marshalGetFileRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFileRequest =>
    unmarshalGetFileRequestSchema.parse(parseJson(json)),
};

/** Converts GetFileResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetFileResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetFileResponse): string =>
    jsonBigint.stringify(marshalGetFileResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetFileResponse =>
    unmarshalGetFileResponseSchema.parse(parseJson(json)),
};

/** Converts GetInstallationDetailsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetInstallationDetailsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetInstallationDetailsRequest): string =>
    jsonBigint.stringify(
      marshalGetInstallationDetailsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetInstallationDetailsRequest =>
    unmarshalGetInstallationDetailsRequestSchema.parse(parseJson(json)),
};

/** Converts GetLatestVersionProviderAnalyticsDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetLatestVersionProviderAnalyticsDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (
    message: GetLatestVersionProviderAnalyticsDashboardRequest
  ): string =>
    jsonBigint.stringify(
      marshalGetLatestVersionProviderAnalyticsDashboardRequestSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetLatestVersionProviderAnalyticsDashboardRequest =>
    unmarshalGetLatestVersionProviderAnalyticsDashboardRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetLatestVersionProviderAnalyticsDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetLatestVersionProviderAnalyticsDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (
    message: GetLatestVersionProviderAnalyticsDashboardResponse
  ): string =>
    jsonBigint.stringify(
      marshalGetLatestVersionProviderAnalyticsDashboardResponseSchema.parse(
        message
      )
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (
    json: string
  ): GetLatestVersionProviderAnalyticsDashboardResponse =>
    unmarshalGetLatestVersionProviderAnalyticsDashboardResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetListingContentMetadataRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetListingContentMetadataRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetListingContentMetadataRequest): string =>
    jsonBigint.stringify(
      marshalGetListingContentMetadataRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetListingContentMetadataRequest =>
    unmarshalGetListingContentMetadataRequestSchema.parse(parseJson(json)),
};

/** Converts GetListingContentMetadataResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetListingContentMetadataResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetListingContentMetadataResponse): string =>
    jsonBigint.stringify(
      marshalGetListingContentMetadataResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetListingContentMetadataResponse =>
    unmarshalGetListingContentMetadataResponseSchema.parse(parseJson(json)),
};

/** Converts GetListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetListingRequest): string =>
    jsonBigint.stringify(marshalGetListingRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetListingRequest =>
    unmarshalGetListingRequestSchema.parse(parseJson(json)),
};

/** Converts GetListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetListingResponse): string =>
    jsonBigint.stringify(marshalGetListingResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetListingResponse =>
    unmarshalGetListingResponseSchema.parse(parseJson(json)),
};

/** Converts GetListingsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetListingsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetListingsResponse): string =>
    jsonBigint.stringify(marshalGetListingsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetListingsResponse =>
    unmarshalGetListingsResponseSchema.parse(parseJson(json)),
};

/** Converts GetPersonalizationRequestsForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPersonalizationRequestsForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPersonalizationRequestsForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalGetPersonalizationRequestsForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPersonalizationRequestsForConsumerRequest =>
    unmarshalGetPersonalizationRequestsForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPersonalizationRequestsForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPersonalizationRequestsForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPersonalizationRequestsForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalGetPersonalizationRequestsForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPersonalizationRequestsForConsumerResponse =>
    unmarshalGetPersonalizationRequestsForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPersonalizationRequestsForProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPersonalizationRequestsForProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPersonalizationRequestsForProviderRequest): string =>
    jsonBigint.stringify(
      marshalGetPersonalizationRequestsForProviderRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPersonalizationRequestsForProviderRequest =>
    unmarshalGetPersonalizationRequestsForProviderRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPersonalizationRequestsForProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPersonalizationRequestsForProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPersonalizationRequestsForProviderResponse): string =>
    jsonBigint.stringify(
      marshalGetPersonalizationRequestsForProviderResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPersonalizationRequestsForProviderResponse =>
    unmarshalGetPersonalizationRequestsForProviderResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetProviderRequest): string =>
    jsonBigint.stringify(marshalGetProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetProviderRequest =>
    unmarshalGetProviderRequestSchema.parse(parseJson(json)),
};

/** Converts GetProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetProviderResponse): string =>
    jsonBigint.stringify(marshalGetProviderResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetProviderResponse =>
    unmarshalGetProviderResponseSchema.parse(parseJson(json)),
};

/** Converts GetPublishedListingForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedListingForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedListingForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalGetPublishedListingForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedListingForConsumerRequest =>
    unmarshalGetPublishedListingForConsumerRequestSchema.parse(parseJson(json)),
};

/** Converts GetPublishedListingForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedListingForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedListingForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalGetPublishedListingForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedListingForConsumerResponse =>
    unmarshalGetPublishedListingForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPublishedListingsForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedListingsForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedListingsForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalGetPublishedListingsForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedListingsForConsumerResponse =>
    unmarshalGetPublishedListingsForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPublishedProviderForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedProviderForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedProviderForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalGetPublishedProviderForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedProviderForConsumerRequest =>
    unmarshalGetPublishedProviderForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts GetPublishedProviderForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPublishedProviderForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPublishedProviderForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalGetPublishedProviderForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetPublishedProviderForConsumerResponse =>
    unmarshalGetPublishedProviderForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts InstallationDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const InstallationDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: InstallationDetail): string =>
    jsonBigint.stringify(marshalInstallationDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): InstallationDetail =>
    unmarshalInstallationDetailSchema.parse(parseJson(json)),
};

/** Converts ListAllInstallationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListAllInstallationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListAllInstallationsResponse): string =>
    jsonBigint.stringify(
      marshalListAllInstallationsResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListAllInstallationsResponse =>
    unmarshalListAllInstallationsResponseSchema.parse(parseJson(json)),
};

/** Converts ListExchangeFiltersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangeFiltersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangeFiltersRequest): string =>
    jsonBigint.stringify(
      marshalListExchangeFiltersRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangeFiltersRequest =>
    unmarshalListExchangeFiltersRequestSchema.parse(parseJson(json)),
};

/** Converts ListExchangeFiltersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangeFiltersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangeFiltersResponse): string =>
    jsonBigint.stringify(
      marshalListExchangeFiltersResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangeFiltersResponse =>
    unmarshalListExchangeFiltersResponseSchema.parse(parseJson(json)),
};

/** Converts ListExchangesForListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangesForListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangesForListingRequest): string =>
    jsonBigint.stringify(
      marshalListExchangesForListingRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangesForListingRequest =>
    unmarshalListExchangesForListingRequestSchema.parse(parseJson(json)),
};

/** Converts ListExchangesForListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangesForListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangesForListingResponse): string =>
    jsonBigint.stringify(
      marshalListExchangesForListingResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangesForListingResponse =>
    unmarshalListExchangesForListingResponseSchema.parse(parseJson(json)),
};

/** Converts ListExchangesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangesRequest): string =>
    jsonBigint.stringify(marshalListExchangesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangesRequest =>
    unmarshalListExchangesRequestSchema.parse(parseJson(json)),
};

/** Converts ListExchangesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListExchangesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListExchangesResponse): string =>
    jsonBigint.stringify(marshalListExchangesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListExchangesResponse =>
    unmarshalListExchangesResponseSchema.parse(parseJson(json)),
};

/** Converts ListFilesRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFilesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFilesRequest): string =>
    jsonBigint.stringify(marshalListFilesRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFilesRequest =>
    unmarshalListFilesRequestSchema.parse(parseJson(json)),
};

/** Converts ListFilesResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFilesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFilesResponse): string =>
    jsonBigint.stringify(marshalListFilesResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFilesResponse =>
    unmarshalListFilesResponseSchema.parse(parseJson(json)),
};

/** Converts ListFulfillmentsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListFulfillmentsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListFulfillmentsResponse): string =>
    jsonBigint.stringify(marshalListFulfillmentsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListFulfillmentsResponse =>
    unmarshalListFulfillmentsResponseSchema.parse(parseJson(json)),
};

/** Converts ListInstallationsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstallationsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstallationsRequest): string =>
    jsonBigint.stringify(marshalListInstallationsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstallationsRequest =>
    unmarshalListInstallationsRequestSchema.parse(parseJson(json)),
};

/** Converts ListInstallationsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListInstallationsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListInstallationsResponse): string =>
    jsonBigint.stringify(marshalListInstallationsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListInstallationsResponse =>
    unmarshalListInstallationsResponseSchema.parse(parseJson(json)),
};

/** Converts ListListingFulfillmentsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListListingFulfillmentsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListListingFulfillmentsRequest): string =>
    jsonBigint.stringify(
      marshalListListingFulfillmentsRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListListingFulfillmentsRequest =>
    unmarshalListListingFulfillmentsRequestSchema.parse(parseJson(json)),
};

/** Converts ListListingsForExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListListingsForExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListListingsForExchangeRequest): string =>
    jsonBigint.stringify(
      marshalListListingsForExchangeRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListListingsForExchangeRequest =>
    unmarshalListListingsForExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts ListListingsForExchangeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListListingsForExchangeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListListingsForExchangeResponse): string =>
    jsonBigint.stringify(
      marshalListListingsForExchangeResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListListingsForExchangeResponse =>
    unmarshalListListingsForExchangeResponseSchema.parse(parseJson(json)),
};

/** Converts ListListingsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListListingsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListListingsRequest): string =>
    jsonBigint.stringify(marshalListListingsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListListingsRequest =>
    unmarshalListListingsRequestSchema.parse(parseJson(json)),
};

/** Converts ListPersonalizationRequestsForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPersonalizationRequestsForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPersonalizationRequestsForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalListPersonalizationRequestsForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPersonalizationRequestsForConsumerRequest =>
    unmarshalListPersonalizationRequestsForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListProviderAnalyticsDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderAnalyticsDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderAnalyticsDashboardRequest): string =>
    jsonBigint.stringify(
      marshalListProviderAnalyticsDashboardRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderAnalyticsDashboardRequest =>
    unmarshalListProviderAnalyticsDashboardRequestSchema.parse(parseJson(json)),
};

/** Converts ListProviderAnalyticsDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProviderAnalyticsDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProviderAnalyticsDashboardResponse): string =>
    jsonBigint.stringify(
      marshalListProviderAnalyticsDashboardResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProviderAnalyticsDashboardResponse =>
    unmarshalListProviderAnalyticsDashboardResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListProvidersRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProvidersRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProvidersRequest): string =>
    jsonBigint.stringify(marshalListProvidersRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProvidersRequest =>
    unmarshalListProvidersRequestSchema.parse(parseJson(json)),
};

/** Converts ListProvidersResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListProvidersResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListProvidersResponse): string =>
    jsonBigint.stringify(marshalListProvidersResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListProvidersResponse =>
    unmarshalListProvidersResponseSchema.parse(parseJson(json)),
};

/** Converts ListPublishedListingsForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedListingsForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedListingsForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalListPublishedListingsForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedListingsForConsumerRequest =>
    unmarshalListPublishedListingsForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPublishedProvidersForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedProvidersForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedProvidersForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalListPublishedProvidersForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedProvidersForConsumerRequest =>
    unmarshalListPublishedProvidersForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts ListPublishedProvidersForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPublishedProvidersForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPublishedProvidersForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalListPublishedProvidersForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListPublishedProvidersForConsumerResponse =>
    unmarshalListPublishedProvidersForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts Listing messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Listing = {
  /** Returns the JSON of the message. */
  toJson: (message: Listing): string =>
    jsonBigint.stringify(marshalListingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Listing =>
    unmarshalListingSchema.parse(parseJson(json)),
};

/** Converts ListingDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListingDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: ListingDetail): string =>
    jsonBigint.stringify(marshalListingDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListingDetail =>
    unmarshalListingDetailSchema.parse(parseJson(json)),
};

/** Converts ListingFulfillment messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListingFulfillment = {
  /** Returns the JSON of the message. */
  toJson: (message: ListingFulfillment): string =>
    jsonBigint.stringify(marshalListingFulfillmentSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListingFulfillment =>
    unmarshalListingFulfillmentSchema.parse(parseJson(json)),
};

/** Converts ListingSetting messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListingSetting = {
  /** Returns the JSON of the message. */
  toJson: (message: ListingSetting): string =>
    jsonBigint.stringify(marshalListingSettingSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListingSetting =>
    unmarshalListingSettingSchema.parse(parseJson(json)),
};

/** Converts ListingSummary messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListingSummary = {
  /** Returns the JSON of the message. */
  toJson: (message: ListingSummary): string =>
    jsonBigint.stringify(marshalListingSummarySchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListingSummary =>
    unmarshalListingSummarySchema.parse(parseJson(json)),
};

/** Converts ListingTag messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListingTag = {
  /** Returns the JSON of the message. */
  toJson: (message: ListingTag): string =>
    jsonBigint.stringify(marshalListingTagSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListingTag =>
    unmarshalListingTagSchema.parse(parseJson(json)),
};

/** Converts PersonalizationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PersonalizationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: PersonalizationRequest): string =>
    jsonBigint.stringify(marshalPersonalizationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): PersonalizationRequest =>
    unmarshalPersonalizationRequestSchema.parse(parseJson(json)),
};

/** Converts ProviderInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ProviderInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ProviderInfo): string =>
    jsonBigint.stringify(marshalProviderInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ProviderInfo =>
    unmarshalProviderInfoSchema.parse(parseJson(json)),
};

/** Converts RegionInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RegionInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RegionInfo): string =>
    jsonBigint.stringify(marshalRegionInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RegionInfo =>
    unmarshalRegionInfoSchema.parse(parseJson(json)),
};

/** Converts RemoveExchangeForListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveExchangeForListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveExchangeForListingRequest): string =>
    jsonBigint.stringify(
      marshalRemoveExchangeForListingRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveExchangeForListingRequest =>
    unmarshalRemoveExchangeForListingRequestSchema.parse(parseJson(json)),
};

/** Converts RemoveExchangeForListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RemoveExchangeForListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: RemoveExchangeForListingResponse): string =>
    jsonBigint.stringify(
      marshalRemoveExchangeForListingResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RemoveExchangeForListingResponse =>
    unmarshalRemoveExchangeForListingResponseSchema.parse(parseJson(json)),
};

/** Converts RepoInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepoInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: RepoInfo): string =>
    jsonBigint.stringify(marshalRepoInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepoInfo =>
    unmarshalRepoInfoSchema.parse(parseJson(json)),
};

/** Converts RepoInstallation messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RepoInstallation = {
  /** Returns the JSON of the message. */
  toJson: (message: RepoInstallation): string =>
    jsonBigint.stringify(marshalRepoInstallationSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): RepoInstallation =>
    unmarshalRepoInstallationSchema.parse(parseJson(json)),
};

/** Converts SearchPublishedListingsForConsumerRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchPublishedListingsForConsumerRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchPublishedListingsForConsumerRequest): string =>
    jsonBigint.stringify(
      marshalSearchPublishedListingsForConsumerRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchPublishedListingsForConsumerRequest =>
    unmarshalSearchPublishedListingsForConsumerRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts SearchPublishedListingsForConsumerResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SearchPublishedListingsForConsumerResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: SearchPublishedListingsForConsumerResponse): string =>
    jsonBigint.stringify(
      marshalSearchPublishedListingsForConsumerResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SearchPublishedListingsForConsumerResponse =>
    unmarshalSearchPublishedListingsForConsumerResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts ShareInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ShareInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: ShareInfo): string =>
    jsonBigint.stringify(marshalShareInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ShareInfo =>
    unmarshalShareInfoSchema.parse(parseJson(json)),
};

/** Converts SharedDataObject messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const SharedDataObject = {
  /** Returns the JSON of the message. */
  toJson: (message: SharedDataObject): string =>
    jsonBigint.stringify(marshalSharedDataObjectSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): SharedDataObject =>
    unmarshalSharedDataObjectSchema.parse(parseJson(json)),
};

/** Converts TokenDetail messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TokenDetail = {
  /** Returns the JSON of the message. */
  toJson: (message: TokenDetail): string =>
    jsonBigint.stringify(marshalTokenDetailSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TokenDetail =>
    unmarshalTokenDetailSchema.parse(parseJson(json)),
};

/** Converts TokenInfo messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TokenInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: TokenInfo): string =>
    jsonBigint.stringify(marshalTokenInfoSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): TokenInfo =>
    unmarshalTokenInfoSchema.parse(parseJson(json)),
};

/** Converts UpdateExchangeFilterRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExchangeFilterRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExchangeFilterRequest): string =>
    jsonBigint.stringify(
      marshalUpdateExchangeFilterRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExchangeFilterRequest =>
    unmarshalUpdateExchangeFilterRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateExchangeFilterResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExchangeFilterResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExchangeFilterResponse): string =>
    jsonBigint.stringify(
      marshalUpdateExchangeFilterResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExchangeFilterResponse =>
    unmarshalUpdateExchangeFilterResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateExchangeRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExchangeRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExchangeRequest): string =>
    jsonBigint.stringify(marshalUpdateExchangeRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExchangeRequest =>
    unmarshalUpdateExchangeRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateExchangeResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateExchangeResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateExchangeResponse): string =>
    jsonBigint.stringify(marshalUpdateExchangeResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateExchangeResponse =>
    unmarshalUpdateExchangeResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateInstallationRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateInstallationRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateInstallationRequest): string =>
    jsonBigint.stringify(marshalUpdateInstallationRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateInstallationRequest =>
    unmarshalUpdateInstallationRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateInstallationResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateInstallationResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateInstallationResponse): string =>
    jsonBigint.stringify(
      marshalUpdateInstallationResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateInstallationResponse =>
    unmarshalUpdateInstallationResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateListingRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateListingRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateListingRequest): string =>
    jsonBigint.stringify(marshalUpdateListingRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateListingRequest =>
    unmarshalUpdateListingRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateListingResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateListingResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateListingResponse): string =>
    jsonBigint.stringify(marshalUpdateListingResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateListingResponse =>
    unmarshalUpdateListingResponseSchema.parse(parseJson(json)),
};

/** Converts UpdatePersonalizationRequestStatusRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePersonalizationRequestStatusRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePersonalizationRequestStatusRequest): string =>
    jsonBigint.stringify(
      marshalUpdatePersonalizationRequestStatusRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePersonalizationRequestStatusRequest =>
    unmarshalUpdatePersonalizationRequestStatusRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdatePersonalizationRequestStatusResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePersonalizationRequestStatusResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePersonalizationRequestStatusResponse): string =>
    jsonBigint.stringify(
      marshalUpdatePersonalizationRequestStatusResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdatePersonalizationRequestStatusResponse =>
    unmarshalUpdatePersonalizationRequestStatusResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateProviderAnalyticsDashboardRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateProviderAnalyticsDashboardRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateProviderAnalyticsDashboardRequest): string =>
    jsonBigint.stringify(
      marshalUpdateProviderAnalyticsDashboardRequestSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateProviderAnalyticsDashboardRequest =>
    unmarshalUpdateProviderAnalyticsDashboardRequestSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateProviderAnalyticsDashboardResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateProviderAnalyticsDashboardResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateProviderAnalyticsDashboardResponse): string =>
    jsonBigint.stringify(
      marshalUpdateProviderAnalyticsDashboardResponseSchema.parse(message)
    ),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateProviderAnalyticsDashboardResponse =>
    unmarshalUpdateProviderAnalyticsDashboardResponseSchema.parse(
      parseJson(json)
    ),
};

/** Converts UpdateProviderRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateProviderRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateProviderRequest): string =>
    jsonBigint.stringify(marshalUpdateProviderRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateProviderRequest =>
    unmarshalUpdateProviderRequestSchema.parse(parseJson(json)),
};

/** Converts UpdateProviderResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateProviderResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateProviderResponse): string =>
    jsonBigint.stringify(marshalUpdateProviderResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateProviderResponse =>
    unmarshalUpdateProviderResponseSchema.parse(parseJson(json)),
};
