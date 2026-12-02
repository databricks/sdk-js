// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {FieldMask} from '@databricks/sdk-core/wkt';
import type {FieldMaskSchema} from '@databricks/sdk-core/wkt';
import JSONBig from 'json-bigint';
import {z} from 'zod';

// JSON codec that preserves int64 precision, as in utils.ts.
const jsonBigint = JSONBig({useNativeBigInt: true});

// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const PolicyType = {
  /** For detecting field not being set to a supported value */
  POLICY_TYPE_UNSPECIFIED: 'POLICY_TYPE_UNSPECIFIED',
  POLICY_TYPE_ROW_FILTER: 'POLICY_TYPE_ROW_FILTER',
  POLICY_TYPE_COLUMN_MASK: 'POLICY_TYPE_COLUMN_MASK',
  POLICY_TYPE_DENY: 'POLICY_TYPE_DENY',
  POLICY_TYPE_GRANT: 'POLICY_TYPE_GRANT',
} as const;
export type PolicyType =
  | (typeof PolicyType)[keyof typeof PolicyType]
  | (string & {});

/** The type of Unity Catalog securable. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Enum-style const object.
export const SecurableType = {
  CATALOG: 'CATALOG',
  SCHEMA: 'SCHEMA',
  TABLE: 'TABLE',
  STORAGE_CREDENTIAL: 'STORAGE_CREDENTIAL',
  EXTERNAL_LOCATION: 'EXTERNAL_LOCATION',
  FUNCTION: 'FUNCTION',
  SHARE: 'SHARE',
  PROVIDER: 'PROVIDER',
  RECIPIENT: 'RECIPIENT',
  CLEAN_ROOM: 'CLEAN_ROOM',
  METASTORE: 'METASTORE',
  PIPELINE: 'PIPELINE',
  VOLUME: 'VOLUME',
  CONNECTION: 'CONNECTION',
  CREDENTIAL: 'CREDENTIAL',
  EXTERNAL_METADATA: 'EXTERNAL_METADATA',
  /** TODO: [UC-2980] Staging tables aren't full-fleged securables yet. */
  STAGING_TABLE: 'STAGING_TABLE',
  MODEL: 'MODEL',
  MODEL_SERVICE: 'MODEL_SERVICE',
  MCP_SERVICE: 'MCP_SERVICE',
  MODEL_PROVIDER_SERVICE: 'MODEL_PROVIDER_SERVICE',
  AGENT_SERVICE: 'AGENT_SERVICE',
  SKILL: 'SKILL',
  /** A Feature Store feature in Unity Catalog. Three-level namespace catalog.schema.feature. */
  FEATURE: 'FEATURE',
} as const;
export type SecurableType =
  | (typeof SecurableType)[keyof typeof SecurableType]
  | (string & {});

export interface ColumnMaskOptions {
  /**
   * The fully qualified name of the column mask function.
   * The function is called on each row of the target table.
   * The function's first argument and its return type should match the type of the masked column.
   * Required on create and update.
   */
  functionName?: string | undefined;
  /**
   * The alias of the column to be masked. The alias must refer to one of matched columns.
   * The values of the column is passed to the column mask function as the first argument.
   * Required on create and update.
   */
  onColumn?: string | undefined;
  /**
   * Optional list of column aliases or constant literals to be passed as additional arguments to the column mask function.
   * The type of each column should match the positional argument of the column mask function.
   */
  using?: FunctionArgument[] | undefined;
}

/** Extracts the value of a column-level tag: get_column_tag_value(col, "tagKey"). */
export interface ColumnTagValueExtraction {
  /** The alias from MATCH COLUMNS that identifies the column. */
  columnAlias?: string | undefined;
  /** 1024 matches the max_length on FunctionArgument.constant above. */
  tagKey?: string | undefined;
}

export interface CreatePolicyRequest {
  /** Required. The policy to create. */
  policyInfo?: PolicyInfo | undefined;
}

export interface DeletePolicyRequest {
  /** Required. The type of the securable to delete the policy from. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of the securable to delete the policy from. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to delete */
  name?: string | undefined;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface DeletePolicyResponse {}

export interface DenyOptions {
  /**
   * List of privileges to deny.
   * When any of these privileges are requested, the policy will deny access
   * if the principal and condition match.
   * Required on create and update.
   */
  privileges?: string[] | undefined;
}

/**
 * An expression that is evaluated at query time against per-request context.
 * New variants (e.g., identity attributes) are added as additional oneof cases.
 */
export interface FunctionArgExpression {
  expr?:
    | {
        $case: 'tagIntrospection';
        /** An expression that introspects tags at query time. */
        tagIntrospection: TagIntrospectionExpression;
      }
    | undefined;
}

export interface FunctionArgument {
  /** A positional argument pass to a row filter or column mask function. */
  arg?:
    | {
        $case: 'alias';
        /** The alias of a matched column. */
        alias: string;
      }
    | {
        $case: 'constant';
        /** A constant literal. */
        constant: string;
      }
    | {
        $case: 'functionArgExpression';
        /**
         * An expression evaluated at query time. Wraps per-request expression variants
         * (e.g., tag introspection) so new variants can be added without extending the
         * FunctionArgument oneof.
         */
        functionArgExpression: FunctionArgExpression;
      }
    | undefined;
}

export interface GetPolicyRequest {
  /** Required. The type of the securable to retrieve the policy for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of securable to retrieve policy for. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to retrieve. */
  name?: string | undefined;
}

/** A governed tag referenced by a policy condition. */
export interface GovernedTagReference {
  /** The governed tag key. */
  tagKey?: string | undefined;
  /** The governed tag value, when the policy references a specific value. */
  tagValue?: string | undefined;
}

export interface GrantOptions {
  /**
   * List of privileges to grant.
   * When any of these privileges are requested, the policy will grant access
   * if the principal and condition match.
   * Required on create and update.
   */
  privileges?: string[] | undefined;
}

export interface ListPoliciesRequest {
  /** Required. The type of the securable to list policies for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of securable to list policies for. */
  onSecurableFullname?: string | undefined;
  /**
   * Optional. Whether to include policies defined on parent securables.
   * By default, the inherited policies are not included.
   */
  includeInherited?: boolean | undefined;
  /**
   * Optional.  Maximum number of policies to return on a single page (page length).
   * - When not set or set to 0, the page length is set to a server configured value (recommended);
   * - When set to a value greater than 0, the page length is the minimum of this value and a server configured value;
   */
  maxResults?: number | undefined;
  /** Optional. Opaque pagination token to go to next page based on previous query. */
  pageToken?: string | undefined;
}

export interface ListPoliciesResponse {
  /** The list of retrieved policies. */
  policies?: PolicyInfo[] | undefined;
  /**
   * Optional opaque token for continuing pagination. `page_token` should be set to this value for
   * the next request to retrieve the next page of results.
   */
  nextPageToken?: string | undefined;
}

export interface MatchColumn {
  /** The condition expression used to match a table column. */
  condition?: string | undefined;
  /** Optional alias of the matched column. */
  alias?: string | undefined;
}

export interface PolicyInfo {
  /** Unique identifier of the policy. This field is output only and is generated by the system. */
  id?: string | undefined;
  /**
   * Type of the securable on which the policy is defined.
   * Only `CATALOG`, `SCHEMA` and `TABLE` are supported at this moment.
   * Required on create.
   */
  onSecurableType?: SecurableType | undefined;
  /**
   * Full name of the securable on which the policy is defined.
   * Required on create.
   */
  onSecurableFullname?: string | undefined;
  /**
   * Name of the policy. Required on create and optional on update.
   * To rename the policy, set `name` to a different value on update.
   */
  name?: string | undefined;
  /** Optional description of the policy. */
  comment?: string | undefined;
  /**
   * List of user or group names that the policy applies to.
   * Required on create and optional on update.
   */
  toPrincipals?: string[] | undefined;
  /** Optional list of user or group names that should be excluded from the policy. */
  exceptPrincipals?: string[] | undefined;
  /**
   * Type of securables that the policy should take effect on.
   * Required on create and optional on update.
   */
  forSecurableType?: SecurableType | undefined;
  /** Optional condition when the policy should take effect. */
  whenCondition?: string | undefined;
  /** Type of the policy. Required on create. */
  policyType?: PolicyType | undefined;
  /**
   * (--[Create:REQ Update:OPT] Type-specific options for the Policy--)
   * Type-specific options for the policy.
   */
  options?:
    | {
        $case: 'rowFilter';
        /**
         * Options for row filter policies. Valid only if `policy_type` is `POLICY_TYPE_ROW_FILTER`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        rowFilter: RowFilterOptions;
      }
    | {
        $case: 'columnMask';
        /**
         * Options for column mask policies. Valid only if `policy_type` is `POLICY_TYPE_COLUMN_MASK`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        columnMask: ColumnMaskOptions;
      }
    | {
        $case: 'deny';
        /**
         * Options for deny policies. Valid only if `policy_type` is `POLICY_TYPE_DENY`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        deny: DenyOptions;
      }
    | {
        $case: 'grant';
        /**
         * Options for grant policies. Valid only if `policy_type` is `POLICY_TYPE_GRANT`.
         * Required on create and optional on update. When specified on update,
         * the new options will replace the existing options as a whole.
         */
        grant: GrantOptions;
      }
    | undefined;
  /**
   * Optional list of condition expressions used to match table columns.
   * Only valid when `for_securable_type` is `TABLE`.
   * When specified, the policy only applies to tables whose columns satisfy all match conditions.
   */
  matchColumns?: MatchColumn[] | undefined;
  /** Time at which the policy was created, in epoch milliseconds. Output only. */
  createdAt?: bigint | undefined;
  /** Username of the user who created the policy. Output only. */
  createdBy?: string | undefined;
  /** Time at which the policy was last modified, in epoch milliseconds. Output only. */
  updatedAt?: bigint | undefined;
  /** Username of the user who last modified the policy. Output only. */
  updatedBy?: string | undefined;
  /** Governed tag keys and values referenced by this policy's conditions and function arguments. Output only. */
  governedTags?: GovernedTagReference[] | undefined;
}

export interface RowFilterOptions {
  /**
   * The fully qualified name of the row filter function.
   * The function is called on each row of the target table. It should return a boolean value
   * indicating whether the row should be visible to the user.
   * Required on create and update.
   */
  functionName?: string | undefined;
  /**
   * Optional list of column aliases or constant literals to be passed as arguments to the row filter function.
   * The type of each column should match the positional argument of the row filter function.
   */
  using?: FunctionArgument[] | undefined;
}

/** An expression that introspects tags at query time. */
export interface TagIntrospectionExpression {
  /** The tag introspection variant to evaluate at query time. */
  expr?:
    | {
        $case: 'tagValue';
        /** Extracts the value of a securable-level tag. */
        tagValue: TagValueExtraction;
      }
    | {
        $case: 'columnTagValue';
        /** Extracts the value of a column-level tag. */
        columnTagValue: ColumnTagValueExtraction;
      }
    | undefined;
}

/** Extracts the value of a securable-level tag: get_tag_value("tagKey"). */
export interface TagValueExtraction {
  /** 1024 matches the max_length on FunctionArgument.constant above. */
  tagKey?: string | undefined;
}

export interface UpdatePolicyRequest {
  /** Required. The type of the securable to update the policy for. */
  onSecurableType?: string | undefined;
  /** Required. The fully qualified name of the securable to update the policy for. */
  onSecurableFullname?: string | undefined;
  /** Required. The name of the policy to update. */
  name?: string | undefined;
  /**
   * Optional fields to update. This is the request body for updating a policy.
   * Use `update_mask` field to specify which fields in the request is to be updated.
   * - If `update_mask` is empty or "*", all specified fields will be updated.
   * - If `update_mask` is specified, only the fields specified in the `update_mask` will be updated.
   * If a field is specified in `update_mask` and not set in the request, the field will be cleared.
   * Users can use the update mask to explicitly unset optional fields such as
   * `exception_principals` and `when_condition`.
   */
  policyInfo?: PolicyInfo | undefined;
  /**
   * Optional. The update mask field for specifying user intentions on which
   * fields to update in the request.
   */
  updateMask?: FieldMask<PolicyInfo> | undefined;
}

export const unmarshalColumnMaskOptionsSchema: z.ZodType<ColumnMaskOptions> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_column: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using: z
      .array(z.lazy(() => unmarshalFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    onColumn: d.on_column,
    using: d.using,
  }));

export const unmarshalColumnTagValueExtractionSchema: z.ZodType<ColumnTagValueExtraction> =
  z
    .object({
      column_alias: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      columnAlias: d.column_alias,
      tagKey: d.tag_key,
    }));

export const unmarshalCreatePolicyRequestSchema: z.ZodType<CreatePolicyRequest> =
  z
    .object({
      policy_info: z
        .lazy(() => unmarshalPolicyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      policyInfo: d.policy_info,
    }));

export const unmarshalDeletePolicyRequestSchema: z.ZodType<DeletePolicyRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      name: d.name,
    }));

export const unmarshalDeletePolicyResponseSchema: z.ZodType<DeletePolicyResponse> =
  z.object({});

export const unmarshalDenyOptionsSchema: z.ZodType<DenyOptions> = z
  .object({
    privileges: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const unmarshalFunctionArgExpressionSchema: z.ZodType<FunctionArgExpression> =
  z
    .object({
      tag_introspection: z
        .lazy(() => unmarshalTagIntrospectionExpressionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      expr:
        d.tag_introspection !== undefined
          ? {
              $case: 'tagIntrospection' as const,
              tagIntrospection: d.tag_introspection,
            }
          : undefined,
    }));

export const unmarshalFunctionArgumentSchema: z.ZodType<FunctionArgument> = z
  .object({
    alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    constant: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    function_arg_expression: z
      .lazy(() => unmarshalFunctionArgExpressionSchema)
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.alias, d.constant, d.function_arg_expression].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'FunctionArgument.Arg: multiple oneof members set'}
  )
  .transform(d => ({
    arg:
      d.alias !== undefined
        ? {$case: 'alias' as const, alias: d.alias}
        : d.constant !== undefined
          ? {$case: 'constant' as const, constant: d.constant}
          : d.function_arg_expression !== undefined
            ? {
                $case: 'functionArgExpression' as const,
                functionArgExpression: d.function_arg_expression,
              }
            : undefined,
  }));

export const unmarshalGetPolicyRequestSchema: z.ZodType<GetPolicyRequest> = z
  .object({
    on_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_fullname: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    onSecurableType: d.on_securable_type,
    onSecurableFullname: d.on_securable_fullname,
    name: d.name,
  }));

export const unmarshalGovernedTagReferenceSchema: z.ZodType<GovernedTagReference> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      tag_value: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
      tagValue: d.tag_value,
    }));

export const unmarshalGrantOptionsSchema: z.ZodType<GrantOptions> = z
  .object({
    privileges: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const unmarshalListPoliciesRequestSchema: z.ZodType<ListPoliciesRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      include_inherited: z
        .boolean()
        .nullish()
        .transform(v => v ?? undefined),
      max_results: z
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
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      includeInherited: d.include_inherited,
      maxResults: d.max_results,
      pageToken: d.page_token,
    }));

export const unmarshalListPoliciesResponseSchema: z.ZodType<ListPoliciesResponse> =
  z
    .object({
      policies: z
        .array(z.lazy(() => unmarshalPolicyInfoSchema))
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

export const unmarshalMatchColumnSchema: z.ZodType<MatchColumn> = z
  .object({
    condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    alias: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    condition: d.condition,
    alias: d.alias,
  }));

export const unmarshalPolicyInfoSchema: z.ZodType<PolicyInfo> = z
  .object({
    id: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    on_securable_fullname: z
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
    to_principals: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    except_principals: z
      .array(z.string())
      .nullish()
      .transform(v => v ?? undefined),
    for_securable_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    when_condition: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    policy_type: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    row_filter: z
      .lazy(() => unmarshalRowFilterOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    column_mask: z
      .lazy(() => unmarshalColumnMaskOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    deny: z
      .lazy(() => unmarshalDenyOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    grant: z
      .lazy(() => unmarshalGrantOptionsSchema)
      .nullish()
      .transform(v => v ?? undefined),
    match_columns: z
      .array(z.lazy(() => unmarshalMatchColumnSchema))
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
    governed_tags: z
      .array(z.lazy(() => unmarshalGovernedTagReferenceSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .refine(
    d =>
      [d.row_filter, d.column_mask, d.deny, d.grant].filter(
        v => v !== undefined
      ).length <= 1,
    {message: 'PolicyInfo.Options: multiple oneof members set'}
  )
  .transform(d => ({
    id: d.id,
    onSecurableType: d.on_securable_type,
    onSecurableFullname: d.on_securable_fullname,
    name: d.name,
    comment: d.comment,
    toPrincipals: d.to_principals,
    exceptPrincipals: d.except_principals,
    forSecurableType: d.for_securable_type,
    whenCondition: d.when_condition,
    policyType: d.policy_type,
    options:
      d.row_filter !== undefined
        ? {$case: 'rowFilter' as const, rowFilter: d.row_filter}
        : d.column_mask !== undefined
          ? {$case: 'columnMask' as const, columnMask: d.column_mask}
          : d.deny !== undefined
            ? {$case: 'deny' as const, deny: d.deny}
            : d.grant !== undefined
              ? {$case: 'grant' as const, grant: d.grant}
              : undefined,
    matchColumns: d.match_columns,
    createdAt: d.created_at,
    createdBy: d.created_by,
    updatedAt: d.updated_at,
    updatedBy: d.updated_by,
    governedTags: d.governed_tags,
  }));

export const unmarshalRowFilterOptionsSchema: z.ZodType<RowFilterOptions> = z
  .object({
    function_name: z
      .string()
      .nullish()
      .transform(v => v ?? undefined),
    using: z
      .array(z.lazy(() => unmarshalFunctionArgumentSchema))
      .nullish()
      .transform(v => v ?? undefined),
  })
  .transform(d => ({
    functionName: d.function_name,
    using: d.using,
  }));

export const unmarshalTagIntrospectionExpressionSchema: z.ZodType<TagIntrospectionExpression> =
  z
    .object({
      tag_value: z
        .lazy(() => unmarshalTagValueExtractionSchema)
        .nullish()
        .transform(v => v ?? undefined),
      column_tag_value: z
        .lazy(() => unmarshalColumnTagValueExtractionSchema)
        .nullish()
        .transform(v => v ?? undefined),
    })
    .refine(
      d =>
        [d.tag_value, d.column_tag_value].filter(v => v !== undefined).length <=
        1,
      {message: 'TagIntrospectionExpression.Expr: multiple oneof members set'}
    )
    .transform(d => ({
      expr:
        d.tag_value !== undefined
          ? {$case: 'tagValue' as const, tagValue: d.tag_value}
          : d.column_tag_value !== undefined
            ? {
                $case: 'columnTagValue' as const,
                columnTagValue: d.column_tag_value,
              }
            : undefined,
    }));

export const unmarshalTagValueExtractionSchema: z.ZodType<TagValueExtraction> =
  z
    .object({
      tag_key: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      tagKey: d.tag_key,
    }));

export const unmarshalUpdatePolicyRequestSchema: z.ZodType<UpdatePolicyRequest> =
  z
    .object({
      on_securable_type: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      on_securable_fullname: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      name: z
        .string()
        .nullish()
        .transform(v => v ?? undefined),
      policy_info: z
        .lazy(() => unmarshalPolicyInfoSchema)
        .nullish()
        .transform(v => v ?? undefined),
      update_mask: z
        .string()
        .transform(s =>
          fieldMaskFromWire<PolicyInfo>(s, policyInfoFieldMaskSchema)
        )
        .nullish()
        .transform(v => v ?? undefined),
    })
    .transform(d => ({
      onSecurableType: d.on_securable_type,
      onSecurableFullname: d.on_securable_fullname,
      name: d.name,
      policyInfo: d.policy_info,
      updateMask: d.update_mask,
    }));

export const marshalColumnMaskOptionsSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    onColumn: z.string().optional(),
    using: z.array(z.lazy(() => marshalFunctionArgumentSchema)).optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    on_column: d.onColumn,
    using: d.using,
  }));

export const marshalColumnTagValueExtractionSchema: z.ZodType = z
  .object({
    columnAlias: z.string().optional(),
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    column_alias: d.columnAlias,
    tag_key: d.tagKey,
  }));

export const marshalCreatePolicyRequestSchema: z.ZodType = z
  .object({
    policyInfo: z.lazy(() => marshalPolicyInfoSchema).optional(),
  })
  .transform(d => ({
    policy_info: d.policyInfo,
  }));

export const marshalDeletePolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
  }));

export const marshalDeletePolicyResponseSchema: z.ZodType = z.object({});

export const marshalDenyOptionsSchema: z.ZodType = z
  .object({
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const marshalFunctionArgExpressionSchema: z.ZodType = z
  .object({
    expr: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('tagIntrospection'),
          tagIntrospection: z.lazy(
            () => marshalTagIntrospectionExpressionSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.expr?.$case === 'tagIntrospection' && {
      tag_introspection: d.expr.tagIntrospection,
    }),
  }));

export const marshalFunctionArgumentSchema: z.ZodType = z
  .object({
    arg: z
      .discriminatedUnion('$case', [
        z.object({$case: z.literal('alias'), alias: z.string()}),
        z.object({$case: z.literal('constant'), constant: z.string()}),
        z.object({
          $case: z.literal('functionArgExpression'),
          functionArgExpression: z.lazy(
            () => marshalFunctionArgExpressionSchema
          ),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.arg?.$case === 'alias' && {alias: d.arg.alias}),
    ...(d.arg?.$case === 'constant' && {constant: d.arg.constant}),
    ...(d.arg?.$case === 'functionArgExpression' && {
      function_arg_expression: d.arg.functionArgExpression,
    }),
  }));

export const marshalGetPolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
  }));

export const marshalGovernedTagReferenceSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
    tagValue: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
    tag_value: d.tagValue,
  }));

export const marshalGrantOptionsSchema: z.ZodType = z
  .object({
    privileges: z.array(z.string()).optional(),
  })
  .transform(d => ({
    privileges: d.privileges,
  }));

export const marshalListPoliciesRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    includeInherited: z.boolean().optional(),
    maxResults: z.number().int().optional(),
    pageToken: z.string().optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    include_inherited: d.includeInherited,
    max_results: d.maxResults,
    page_token: d.pageToken,
  }));

export const marshalListPoliciesResponseSchema: z.ZodType = z
  .object({
    policies: z.array(z.lazy(() => marshalPolicyInfoSchema)).optional(),
    nextPageToken: z.string().optional(),
  })
  .transform(d => ({
    policies: d.policies,
    next_page_token: d.nextPageToken,
  }));

export const marshalMatchColumnSchema: z.ZodType = z
  .object({
    condition: z.string().optional(),
    alias: z.string().optional(),
  })
  .transform(d => ({
    condition: d.condition,
    alias: d.alias,
  }));

export const marshalPolicyInfoSchema: z.ZodType = z
  .object({
    id: z.string().optional(),
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
    comment: z.string().optional(),
    toPrincipals: z.array(z.string()).optional(),
    exceptPrincipals: z.array(z.string()).optional(),
    forSecurableType: z.string().optional(),
    whenCondition: z.string().optional(),
    policyType: z.string().optional(),
    options: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('rowFilter'),
          rowFilter: z.lazy(() => marshalRowFilterOptionsSchema),
        }),
        z.object({
          $case: z.literal('columnMask'),
          columnMask: z.lazy(() => marshalColumnMaskOptionsSchema),
        }),
        z.object({
          $case: z.literal('deny'),
          deny: z.lazy(() => marshalDenyOptionsSchema),
        }),
        z.object({
          $case: z.literal('grant'),
          grant: z.lazy(() => marshalGrantOptionsSchema),
        }),
      ])
      .optional(),
    matchColumns: z.array(z.lazy(() => marshalMatchColumnSchema)).optional(),
    createdAt: z.bigint().optional(),
    createdBy: z.string().optional(),
    updatedAt: z.bigint().optional(),
    updatedBy: z.string().optional(),
    governedTags: z
      .array(z.lazy(() => marshalGovernedTagReferenceSchema))
      .optional(),
  })
  .transform(d => ({
    id: d.id,
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
    comment: d.comment,
    to_principals: d.toPrincipals,
    except_principals: d.exceptPrincipals,
    for_securable_type: d.forSecurableType,
    when_condition: d.whenCondition,
    policy_type: d.policyType,
    ...(d.options?.$case === 'rowFilter' && {row_filter: d.options.rowFilter}),
    ...(d.options?.$case === 'columnMask' && {
      column_mask: d.options.columnMask,
    }),
    ...(d.options?.$case === 'deny' && {deny: d.options.deny}),
    ...(d.options?.$case === 'grant' && {grant: d.options.grant}),
    match_columns: d.matchColumns,
    created_at: d.createdAt,
    created_by: d.createdBy,
    updated_at: d.updatedAt,
    updated_by: d.updatedBy,
    governed_tags: d.governedTags,
  }));

export const marshalRowFilterOptionsSchema: z.ZodType = z
  .object({
    functionName: z.string().optional(),
    using: z.array(z.lazy(() => marshalFunctionArgumentSchema)).optional(),
  })
  .transform(d => ({
    function_name: d.functionName,
    using: d.using,
  }));

export const marshalTagIntrospectionExpressionSchema: z.ZodType = z
  .object({
    expr: z
      .discriminatedUnion('$case', [
        z.object({
          $case: z.literal('tagValue'),
          tagValue: z.lazy(() => marshalTagValueExtractionSchema),
        }),
        z.object({
          $case: z.literal('columnTagValue'),
          columnTagValue: z.lazy(() => marshalColumnTagValueExtractionSchema),
        }),
      ])
      .optional(),
  })
  .transform(d => ({
    ...(d.expr?.$case === 'tagValue' && {tag_value: d.expr.tagValue}),
    ...(d.expr?.$case === 'columnTagValue' && {
      column_tag_value: d.expr.columnTagValue,
    }),
  }));

export const marshalTagValueExtractionSchema: z.ZodType = z
  .object({
    tagKey: z.string().optional(),
  })
  .transform(d => ({
    tag_key: d.tagKey,
  }));

export const marshalUpdatePolicyRequestSchema: z.ZodType = z
  .object({
    onSecurableType: z.string().optional(),
    onSecurableFullname: z.string().optional(),
    name: z.string().optional(),
    policyInfo: z.lazy(() => marshalPolicyInfoSchema).optional(),
    updateMask: z
      .any()
      .transform((m: FieldMask) => m.toString())
      .optional(),
  })
  .transform(d => ({
    on_securable_type: d.onSecurableType,
    on_securable_fullname: d.onSecurableFullname,
    name: d.name,
    policy_info: d.policyInfo,
    update_mask: d.updateMask,
  }));

const columnMaskOptionsFieldMaskSchema: FieldMaskSchema = {
  functionName: {wire: 'function_name'},
  onColumn: {wire: 'on_column'},
  using: {wire: 'using'},
};

const denyOptionsFieldMaskSchema: FieldMaskSchema = {
  privileges: {wire: 'privileges'},
};

const grantOptionsFieldMaskSchema: FieldMaskSchema = {
  privileges: {wire: 'privileges'},
};

const policyInfoFieldMaskSchema: FieldMaskSchema = {
  columnMask: {
    wire: 'column_mask',
    children: () => columnMaskOptionsFieldMaskSchema,
  },
  comment: {wire: 'comment'},
  createdAt: {wire: 'created_at'},
  createdBy: {wire: 'created_by'},
  deny: {wire: 'deny', children: () => denyOptionsFieldMaskSchema},
  exceptPrincipals: {wire: 'except_principals'},
  forSecurableType: {wire: 'for_securable_type'},
  governedTags: {wire: 'governed_tags'},
  grant: {wire: 'grant', children: () => grantOptionsFieldMaskSchema},
  id: {wire: 'id'},
  matchColumns: {wire: 'match_columns'},
  name: {wire: 'name'},
  onSecurableFullname: {wire: 'on_securable_fullname'},
  onSecurableType: {wire: 'on_securable_type'},
  policyType: {wire: 'policy_type'},
  rowFilter: {
    wire: 'row_filter',
    children: () => rowFilterOptionsFieldMaskSchema,
  },
  toPrincipals: {wire: 'to_principals'},
  updatedAt: {wire: 'updated_at'},
  updatedBy: {wire: 'updated_by'},
  whenCondition: {wire: 'when_condition'},
};

export function policyInfoFieldMask(...paths: string[]): FieldMask<PolicyInfo> {
  return FieldMask.build<PolicyInfo>(paths, policyInfoFieldMaskSchema);
}

const rowFilterOptionsFieldMaskSchema: FieldMaskSchema = {
  functionName: {wire: 'function_name'},
  using: {wire: 'using'},
};

// Reads a FieldMask from its wire form, whose paths name wire fields, and throws on a
// path that names no field.
function fieldMaskFromWire<T>(
  wire: string,
  schema: FieldMaskSchema
): FieldMask<T> {
  const paths: string[] = [];
  for (const wirePath of wire === '' ? [] : wire.split(',')) {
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

/** Converts ColumnMaskOptions messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnMaskOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnMaskOptions): string =>
    jsonBigint.stringify(marshalColumnMaskOptionsSchema.parse(message)),
};

/** Converts ColumnTagValueExtraction messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ColumnTagValueExtraction = {
  /** Returns the JSON of the message. */
  toJson: (message: ColumnTagValueExtraction): string =>
    jsonBigint.stringify(marshalColumnTagValueExtractionSchema.parse(message)),
};

/** Converts CreatePolicyRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const CreatePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: CreatePolicyRequest): string =>
    jsonBigint.stringify(marshalCreatePolicyRequestSchema.parse(message)),
};

/** Converts DeletePolicyRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePolicyRequest): string =>
    jsonBigint.stringify(marshalDeletePolicyRequestSchema.parse(message)),
};

/** Converts DeletePolicyResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DeletePolicyResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: DeletePolicyResponse): string =>
    jsonBigint.stringify(marshalDeletePolicyResponseSchema.parse(message)),
};

/** Converts DenyOptions messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const DenyOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: DenyOptions): string =>
    jsonBigint.stringify(marshalDenyOptionsSchema.parse(message)),
};

/** Converts FunctionArgExpression messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionArgExpression = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionArgExpression): string =>
    jsonBigint.stringify(marshalFunctionArgExpressionSchema.parse(message)),
};

/** Converts FunctionArgument messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const FunctionArgument = {
  /** Returns the JSON of the message. */
  toJson: (message: FunctionArgument): string =>
    jsonBigint.stringify(marshalFunctionArgumentSchema.parse(message)),
};

/** Converts GetPolicyRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GetPolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: GetPolicyRequest): string =>
    jsonBigint.stringify(marshalGetPolicyRequestSchema.parse(message)),
};

/** Converts GovernedTagReference messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GovernedTagReference = {
  /** Returns the JSON of the message. */
  toJson: (message: GovernedTagReference): string =>
    jsonBigint.stringify(marshalGovernedTagReferenceSchema.parse(message)),
};

/** Converts GrantOptions messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const GrantOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: GrantOptions): string =>
    jsonBigint.stringify(marshalGrantOptionsSchema.parse(message)),
};

/** Converts ListPoliciesRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPoliciesRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPoliciesRequest): string =>
    jsonBigint.stringify(marshalListPoliciesRequestSchema.parse(message)),
};

/** Converts ListPoliciesResponse messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const ListPoliciesResponse = {
  /** Returns the JSON of the message. */
  toJson: (message: ListPoliciesResponse): string =>
    jsonBigint.stringify(marshalListPoliciesResponseSchema.parse(message)),
};

/** Converts MatchColumn messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const MatchColumn = {
  /** Returns the JSON of the message. */
  toJson: (message: MatchColumn): string =>
    jsonBigint.stringify(marshalMatchColumnSchema.parse(message)),
};

/** Converts PolicyInfo messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const PolicyInfo = {
  /** Returns the JSON of the message. */
  toJson: (message: PolicyInfo): string =>
    jsonBigint.stringify(marshalPolicyInfoSchema.parse(message)),
};

/** Converts RowFilterOptions messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const RowFilterOptions = {
  /** Returns the JSON of the message. */
  toJson: (message: RowFilterOptions): string =>
    jsonBigint.stringify(marshalRowFilterOptionsSchema.parse(message)),
};

/** Converts TagIntrospectionExpression messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagIntrospectionExpression = {
  /** Returns the JSON of the message. */
  toJson: (message: TagIntrospectionExpression): string =>
    jsonBigint.stringify(
      marshalTagIntrospectionExpressionSchema.parse(message)
    ),
};

/** Converts TagValueExtraction messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const TagValueExtraction = {
  /** Returns the JSON of the message. */
  toJson: (message: TagValueExtraction): string =>
    jsonBigint.stringify(marshalTagValueExtractionSchema.parse(message)),
};

/** Converts UpdatePolicyRequest messages to the JSON that the API uses, with the fields that a request sends in its URL path or query as regular fields. */
// eslint-disable-next-line @typescript-eslint/naming-convention -- Message companion object.
export const UpdatePolicyRequest = {
  /** Returns the JSON of the message. */
  toJson: (message: UpdatePolicyRequest): string =>
    jsonBigint.stringify(marshalUpdatePolicyRequestSchema.parse(message)),
};
