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

/** Available icon names for a domain. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const DomainIcon_Name = {
  NAME_UNSPECIFIED: 'NAME_UNSPECIFIED',
  ADDRESS_BOOK: 'ADDRESS_BOOK',
  ALARM: 'ALARM',
  ARROWS_IN: 'ARROWS_IN',
  ATOM: 'ATOM',
  BALLOON: 'BALLOON',
  BANK: 'BANK',
  BARRICADE: 'BARRICADE',
  BASKET: 'BASKET',
  BRIDGE: 'BRIDGE',
  CACTUS: 'CACTUS',
  CALL_BELL: 'CALL_BELL',
  CARROT: 'CARROT',
  CHART_PIE_SLICE: 'CHART_PIE_SLICE',
  CITY: 'CITY',
  CLOUD: 'CLOUD',
  COINS: 'COINS',
  COMPASS_ROSE: 'COMPASS_ROSE',
  CRANE_TOWER: 'CRANE_TOWER',
  CROWN: 'CROWN',
  CUBE_TRANSPARENT: 'CUBE_TRANSPARENT',
  FADERS: 'FADERS',
  FLAG_BANNER_FOLD: 'FLAG_BANNER_FOLD',
  FLAG_CHECKERED: 'FLAG_CHECKERED',
  GAVEL: 'GAVEL',
  HAMBURGER: 'HAMBURGER',
  HEAD_CIRCUIT: 'HEAD_CIRCUIT',
  HOURGLASS_HIGH: 'HOURGLASS_HIGH',
  INTERSECT_THREE: 'INTERSECT_THREE',
  MICROSCOPE: 'MICROSCOPE',
  MOON_STARS: 'MOON_STARS',
  PACKAGE: 'PACKAGE',
  PARACHUTE: 'PARACHUTE',
  PEPPER: 'PEPPER',
  PIGGY_BANK: 'PIGGY_BANK',
  PILL: 'PILL',
  PLANET: 'PLANET',
  PLANT: 'PLANT',
  PLUGS_CONNECTED: 'PLUGS_CONNECTED',
  POPCORN: 'POPCORN',
  PRESENTATION_CHART: 'PRESENTATION_CHART',
  PUZZLE_PIECE: 'PUZZLE_PIECE',
  RAINBOW: 'RAINBOW',
  RANKING: 'RANKING',
  RECEIPT: 'RECEIPT',
  ROCKET: 'ROCKET',
  RULER: 'RULER',
  SAILBOAT: 'SAILBOAT',
  SCALES: 'SCALES',
  SCAN_SMILEY: 'SCAN_SMILEY',
  SCROLL: 'SCROLL',
  SHIELD_CHECKERED: 'SHIELD_CHECKERED',
  SNEAKER: 'SNEAKER',
  SNOWFLAKE: 'SNOWFLAKE',
  SOLAR_ROOF: 'SOLAR_ROOF',
  SPEEDOMETER: 'SPEEDOMETER',
  STAMP: 'STAMP',
  STEPS: 'STEPS',
  STRATEGY: 'STRATEGY',
  SWORD: 'SWORD',
  TELEVISION_SIMPLE: 'TELEVISION_SIMPLE',
  TENT: 'TENT',
  TICKET: 'TICKET',
  TRACTOR: 'TRACTOR',
  TRAFFIC_CONE: 'TRAFFIC_CONE',
  TRAIN: 'TRAIN',
  TREE_EVERGREEN: 'TREE_EVERGREEN',
  TREE_STRUCTURE: 'TREE_STRUCTURE',
  TROLLEY_SUITCASE: 'TROLLEY_SUITCASE',
  TROPHY: 'TROPHY',
  TRUCK_TRAILER: 'TRUCK_TRAILER',
  USERS_THREE: 'USERS_THREE',
  VECTOR_THREE: 'VECTOR_THREE',
} as const;
// eslint-disable-next-line @typescript-eslint/naming-convention -- Proto-style nested enum name.
export type DomainIcon_Name =
  | (typeof DomainIcon_Name)[keyof typeof DomainIcon_Name]
  | (string & {});

export interface CreateDomainRequest {
  /**
   * The domain to create. `tag_key` must be set; it binds the domain to an
   * existing tag policy key.
   */
  domain?: Domain | undefined;
  /**
   * Client-supplied resource ID for the new domain. If omitted, the server
   * generates one.
   */
  domainId?: string | undefined;
}

export interface DeleteDomainRequest {
  /**
   * Full resource name of the domain to delete.
   * Format: `domains/{domain_id}`
   */
  name?: string | undefined;
  /**
   * When false (default), DeleteDomain is rejected with FAILED_PRECONDITION if
   * the domain still has Glossary pages. When true, those pages are deleted
   * first and then the domain is removed.
   */
  force?: boolean | undefined;
}

export interface Domain {
  /**
   * Unique identifier for the domain. If omitted at Create, the server
   * generates one.
   */
  domainId?: string | undefined;
  /** Governed tag key associated with this domain. */
  tagKey?: string | undefined;
  /**
   * Whether to mark the domain as a draft. If omitted on Create, the server
   * applies a default; the resolved value is returned in `effective_draft`.
   */
  draft?: boolean | undefined;
  /** Resolved draft state of the domain. */
  effectiveDraft?: boolean | undefined;
  /** Icon to display for the domain. */
  icon?: DomainIcon | undefined;
  /** Short description (max 280 chars) */
  subtitle?: string | undefined;
  /** Full description (max 4096 chars) */
  description?: string | undefined;
  /** Timestamp when the domain was created. */
  createTime?: Temporal.Instant | undefined;
  /** Principal IDs of the technical owners (users, groups, or service principals). */
  technicalOwnerIds?: bigint[] | undefined;
  /** Principal IDs of the business owners (users, groups, or service principals). */
  businessOwnerIds?: bigint[] | undefined;
  /**
   * Domain ID of the parent. If absent, this is a top-level domain.
   * If present, this domain is a subdomain of the specified parent.
   */
  parentDomainId?: string | undefined;
  /**
   * Full resource name of the domain. The primary identifier for this resource.
   * Format: `domains/{domain_id}`
   * Identifies the domain on get, update, and delete. Not an input on
   * create — to choose the id, set `CreateDomainRequest.domain_id`.
   */
  name?: string | undefined;
  /** Timestamp when the domain was last updated. */
  updateTime?: Temporal.Instant | undefined;
}

/** Icon configuration for a domain. */
export interface DomainIcon {
  name?: DomainIcon_Name | undefined;
  /** Hex color code with # prefix (e.g., "#FF5733"). */
  color?: string | undefined;
}

export interface GetDomainRequest {
  /**
   * Full resource name of the domain to retrieve.
   * Format: `domains/{domain_id}`
   */
  name?: string | undefined;
}

export interface ListDomainsRequest {
  /**
   * Maximum number of domains to return in a single page. Must be positive
   * and at most 1000; defaults to 1000 when omitted.
   */
  pageSize?: number | undefined;
  /**
   * Pagination token from a previous ListDomainsResponse. Returns the first
   * page when absent.
   */
  pageToken?: string | undefined;
  /**
   * Filter by parent domain.
   * - Absent: return all domains regardless of hierarchy.
   * - Present: return only direct children of the specified domain.
   */
  parentDomainId?: string | undefined;
}

export interface ListDomainsResponse {
  /** The domains on the requested page. */
  domains?: Domain[] | undefined;
  /**
   * Pagination token to request the next page of domains. Absent when no
   * further pages remain.
   */
  nextPageToken?: string | undefined;
}

export interface UpdateDomainRequest {
  /**
   * The domain to update. Its `name` field (`domains/{domain_id}`) identifies
   * the domain; masked fields are replaced with the values supplied here.
   */
  domain?: Domain | undefined;
  /**
   * The field mask specifying which fields of the domain to update. Must be
   * non-empty. Fields not in the mask keep their existing values.
   */
  updateMask?: FieldMask<Domain> | undefined;
}

export const unmarshalCreateDomainRequestSchema: z.ZodType<CreateDomainRequest> =
  z
    .object({
      domain: z
        .lazy(() => unmarshalDomainSchema)
        .nullish()
        .transform(v => v ?? undefined),
      domain_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      domain: d.domain,
      domainId: d.domain_id,
    }));

export const unmarshalDeleteDomainRequestSchema: z.ZodType<DeleteDomainRequest> =
  z
    .object({
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      force: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      name: d.name,
      force: d.force,
    }));

export const unmarshalDomainSchema: z.ZodType<Domain> = z
  .object({
    domain_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    tag_key: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    draft: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    effective_draft: z
      .boolean()
      .nullish()
      .transform(v => v ?? undefined),
    icon: z
      .lazy(() => unmarshalDomainIconSchema)
      .nullish()
      .transform(v => v ?? undefined),
    subtitle: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    description: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    create_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
    technical_owner_ids: z
      .array(
        z
          .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
          .transform(v => BigInt(v))
      )
      .nullish()
      .transform(v => v ?? undefined),
    business_owner_ids: z
      .array(
        z
          .union([z.number().int(), z.bigint(), z.string().regex(/^-?\d+$/)])
          .transform(v => BigInt(v))
      )
      .nullish()
      .transform(v => v ?? undefined),
    parent_domain_id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    update_time: z
      .string()
      .transform(s => Temporal.Instant.from(s))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    domainId: d.domain_id,
    tagKey: d.tag_key,
    draft: d.draft,
    effectiveDraft: d.effective_draft,
    icon: d.icon,
    subtitle: d.subtitle,
    description: d.description,
    createTime: d.create_time,
    technicalOwnerIds: d.technical_owner_ids,
    businessOwnerIds: d.business_owner_ids,
    parentDomainId: d.parent_domain_id,
    name: d.name,
    updateTime: d.update_time,
  }));

export const unmarshalDomainIconSchema: z.ZodType<DomainIcon> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    color: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
    color: d.color,
  }));

export const unmarshalGetDomainRequestSchema: z.ZodType<GetDomainRequest> = z
  .object({
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    name: d.name,
  }));

export const unmarshalListDomainsRequestSchema: z.ZodType<ListDomainsRequest> =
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
      parent_domain_id: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      pageSize: d.page_size,
      pageToken: d.page_token,
      parentDomainId: d.parent_domain_id,
    }));

export const unmarshalListDomainsResponseSchema: z.ZodType<ListDomainsResponse> =
  z
    .object({
      domains: z
        .array(z.lazy(() => unmarshalDomainSchema))
        .nullish()
        .transform(v => v ?? undefined),
      next_page_token: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      domains: d.domains,
      nextPageToken: d.next_page_token,
    }));

export const unmarshalUpdateDomainRequestSchema: z.ZodType<UpdateDomainRequest> =
  z
    .object({
      domain: z
        .lazy(() => unmarshalDomainSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s => fieldMaskFromWire<Domain>(s, domainFieldMaskSchema))
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      domain: d.domain,
      updateMask: d.update_mask,
    }));

export const marshalCreateDomainRequestSchema: z.ZodType = z
  .object({
    domain: z.lazy(() => marshalDomainSchema).optional(),
    domainId: z.string().optional(),
  })
  .transform(d => ({
    domain: d.domain,
    domain_id: d.domainId,
  }));

export const marshalDeleteDomainRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    force: z.boolean().optional(),
  })
  .transform(d => ({
    name: d.name,
    force: d.force,
  }));

export const marshalDomainSchema: z.ZodType = z
  .object({
    domainId: z.string().optional(),
    tagKey: z.string().optional(),
    draft: z.boolean().optional(),
    effectiveDraft: z.boolean().optional(),
    icon: z.lazy(() => marshalDomainIconSchema).optional(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    createTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
    technicalOwnerIds: z.array(z.bigint()).optional(),
    businessOwnerIds: z.array(z.bigint()).optional(),
    parentDomainId: z.string().optional(),
    name: z.string().optional(),
    updateTime: z
      .any()
      .transform((d: Temporal.Instant) => timestampToWire(d))
      .optional(),
  })
  .transform(d => ({
    domain_id: d.domainId,
    tag_key: d.tagKey,
    draft: d.draft,
    effective_draft: d.effectiveDraft,
    icon: d.icon,
    subtitle: d.subtitle,
    description: d.description,
    create_time: d.createTime,
    technical_owner_ids: d.technicalOwnerIds,
    business_owner_ids: d.businessOwnerIds,
    parent_domain_id: d.parentDomainId,
    name: d.name,
    update_time: d.updateTime,
  }));

export const marshalDomainIconSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
    color: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
    color: d.color,
  }));

export const marshalGetDomainRequestSchema: z.ZodType = z
  .object({
    name: z.string().optional(),
  })
  .transform(d => ({
    name: d.name,
  }));

export const marshalListDomainsRequestSchema: z.ZodType = z
  .object({
    pageSize: z.number().int().optional(),
    pageToken: z.string().optional(),
    parentDomainId: z.string().optional(),
  })
  .transform(d => ({
    page_size: d.pageSize,
    page_token: d.pageToken,
    parent_domain_id: d.parentDomainId,
  }));

export const marshalListDomainsResponseSchema: z.ZodType = z
  .object({
    domains: z.array(z.lazy(() => marshalDomainSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    domains: d.domains,
    next_page_token: d.nextPageToken,
  }));

export const marshalUpdateDomainRequestSchema: z.ZodType = z
  .object({
    domain: z.lazy(() => marshalDomainSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    domain: d.domain,
    update_mask: d.updateMask,
  }));

const domainFieldMaskSchema: FieldMaskSchema = {
  businessOwnerIds: {wire: 'business_owner_ids'},
  createTime: {wire: 'create_time'},
  description: {wire: 'description'},
  domainId: {wire: 'domain_id'},
  draft: {wire: 'draft'},
  effectiveDraft: {wire: 'effective_draft'},
  icon: {wire: 'icon', children: () => domainIconFieldMaskSchema},
  name: {wire: 'name'},
  parentDomainId: {wire: 'parent_domain_id'},
  subtitle: {wire: 'subtitle'},
  tagKey: {wire: 'tag_key'},
  technicalOwnerIds: {wire: 'technical_owner_ids'},
  updateTime: {wire: 'update_time'},
};

export function domainFieldMask(...paths: string[]): FieldMask<Domain> {
  return FieldMask.build<Domain>(paths, domainFieldMaskSchema);
}

const domainIconFieldMaskSchema: FieldMaskSchema = {
  color: {wire: 'color'},
  name: {wire: 'name'},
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

/** Converts CreateDomainRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreateDomainRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreateDomainRequest): string =>
    jsonBigint.stringify(marshalCreateDomainRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): CreateDomainRequest =>
    unmarshalCreateDomainRequestSchema.parse(parseJson(json)),
};

/** Converts DeleteDomainRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeleteDomainRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeleteDomainRequest): string =>
    jsonBigint.stringify(marshalDeleteDomainRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DeleteDomainRequest =>
    unmarshalDeleteDomainRequestSchema.parse(parseJson(json)),
};

/** Converts Domain messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const Domain = {
  /** Returns the JSON of the message. */
  toJson: (message: Domain): string =>
    jsonBigint.stringify(marshalDomainSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): Domain =>
    unmarshalDomainSchema.parse(parseJson(json)),
};

/** Converts DomainIcon messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DomainIcon = {
  /** Returns the JSON of the message. */
  toJson: (message: DomainIcon): string =>
    jsonBigint.stringify(marshalDomainIconSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): DomainIcon =>
    unmarshalDomainIconSchema.parse(parseJson(json)),
};

/** Converts GetDomainRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetDomainRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetDomainRequest): string =>
    jsonBigint.stringify(marshalGetDomainRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): GetDomainRequest =>
    unmarshalGetDomainRequestSchema.parse(parseJson(json)),
};

/** Converts ListDomainsRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDomainsRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDomainsRequest): string =>
    jsonBigint.stringify(marshalListDomainsRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDomainsRequest =>
    unmarshalListDomainsRequestSchema.parse(parseJson(json)),
};

/** Converts ListDomainsResponse messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListDomainsResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListDomainsResponse): string =>
    jsonBigint.stringify(marshalListDomainsResponseSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): ListDomainsResponse =>
    unmarshalListDomainsResponseSchema.parse(parseJson(json)),
};

/** Converts UpdateDomainRequest messages to and from the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdateDomainRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdateDomainRequest): string =>
    jsonBigint.stringify(marshalUpdateDomainRequestSchema.parse(message)),
  /** Reads the message from its JSON. Throws when the JSON sets two members of one oneof, or a field mask in it names a missing field. */
  fromJson: (json: string): UpdateDomainRequest =>
    unmarshalUpdateDomainRequestSchema.parse(parseJson(json)),
};
