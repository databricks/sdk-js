// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import {VERSION as AUTH_VERSION} from '@databricks/sdk-auth';
import type {ClientInfo} from '@databricks/sdk-core/clientinfo';
import {createDefault} from '@databricks/sdk-core/clientinfo';
import type {Logger} from '@databricks/sdk-core/logger';
import {NoOpLogger} from '@databricks/sdk-core/logger';
import type {CallOptions} from '@databricks/sdk-options/call';
import type {ClientOptions} from '@databricks/sdk-options/client';
import type {LroOptions} from '@databricks/sdk-options/lro';
import type {ResolvedClientConfig} from './transport';
import {checkClientOptions, resolveClientConfig} from './transport';
import {
  buildHttpRequest,
  encodePathVariable,
  executeCall,
  executeHttpCall,
  marshalRequest,
  parseResponse,
  executeWait,
  StillRunningError,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import {z} from 'zod';
import type {
  BackfillFeaturesRequest,
  BackfillFeaturesResponse,
  BackfillOperationMetadata,
  BatchCreateMaterializedFeaturesRequest,
  BatchCreateMaterializedFeaturesResponse,
  CancelOperationRequest,
  CreateFeatureRequest,
  CreateFeatureSpecRequest,
  CreateKafkaConfigRequest,
  CreateMaterializationSetRequest,
  CreateMaterializedFeatureRequest,
  CreateStreamRequest,
  DeleteFeatureRequest,
  DeleteFeatureSpecRequest,
  DeleteKafkaConfigRequest,
  DeleteMaterializationSetRequest,
  DeleteMaterializedFeatureRequest,
  DeleteStreamRequest,
  Feature,
  FeatureSpec,
  GetFeatureRequest,
  GetFeatureSpecRequest,
  GetKafkaConfigRequest,
  GetMaterializationSetRequest,
  GetMaterializedFeatureRequest,
  GetOperationRequest,
  GetStreamRequest,
  KafkaConfig,
  ListFeaturesRequest,
  ListFeaturesResponse,
  ListKafkaConfigsRequest,
  ListKafkaConfigsResponse,
  ListMaterializedFeaturesRequest,
  ListMaterializedFeaturesResponse,
  ListStreamsRequest,
  ListStreamsResponse,
  MaterializationSet,
  MaterializationSetOperationMetadata,
  MaterializedFeature,
  Operation,
  PurgeFeatureEntitiesMetadata,
  PurgeFeatureEntitiesRequest,
  PurgeFeatureEntitiesResponse,
  Stream,
  TriggerMaterializationSetRequest,
  TriggerMaterializationSetResponse,
  UpdateFeatureRequest,
  UpdateKafkaConfigRequest,
  UpdateMaterializationSetRequest,
  UpdateMaterializedFeatureRequest,
  UpdateStreamRequest,
} from './model';
import {
  marshalBackfillFeaturesRequestSchema,
  marshalBatchCreateMaterializedFeaturesRequestSchema,
  marshalCancelOperationRequestSchema,
  marshalFeatureSchema,
  marshalFeatureSpecSchema,
  marshalKafkaConfigSchema,
  marshalMaterializationSetSchema,
  marshalMaterializedFeatureSchema,
  marshalPurgeFeatureEntitiesRequestSchema,
  marshalStreamSchema,
  marshalTriggerMaterializationSetRequestSchema,
  unmarshalBackfillFeaturesResponseSchema,
  unmarshalBackfillOperationMetadataSchema,
  unmarshalBatchCreateMaterializedFeaturesResponseSchema,
  unmarshalFeatureSchema,
  unmarshalFeatureSpecSchema,
  unmarshalKafkaConfigSchema,
  unmarshalListFeaturesResponseSchema,
  unmarshalListKafkaConfigsResponseSchema,
  unmarshalListMaterializedFeaturesResponseSchema,
  unmarshalListStreamsResponseSchema,
  unmarshalMaterializationSetOperationMetadataSchema,
  unmarshalMaterializationSetSchema,
  unmarshalMaterializedFeatureSchema,
  unmarshalOperationSchema,
  unmarshalPurgeFeatureEntitiesMetadataSchema,
  unmarshalPurgeFeatureEntitiesResponseSchema,
  unmarshalStreamSchema,
  unmarshalTriggerMaterializationSetResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class FeaturesClient {
  private readonly options: ClientOptions;
  private readonly logger: Logger;
  // User-Agent segments, composed once at construction from createDefault()
  // merged with this package's identity. Each request adds the auth method,
  // which default credentials choose only when they first sign a request.
  private readonly clientInfo: ClientInfo;
  // Memoized configuration. The profile is resolved once, lazily, on the first
  // request, then reused; host, workspaceId/accountId, and credentials are
  // filled from it when not set explicitly on the options.
  private config: Promise<ResolvedClientConfig> | undefined;

  constructor(options: ClientOptions) {
    checkClientOptions(options);
    this.options = options;
    this.logger = options.logger ?? new NoOpLogger();
    this.clientInfo = createDefault()
      .with(PACKAGE_SEGMENT)
      .with({key: 'sdk-js-auth', value: AUTH_VERSION});
  }

  // Internal SDK implementation: do not depend on this method. It resolves and
  // memoizes client configuration so the host, credentials, User-Agent, and
  // authenticated HTTP client stay consistent.
  protected resolveConfig(): Promise<ResolvedClientConfig> {
    this.config ??= resolveClientConfig(this.options, this.clientInfo);
    return this.config;
  }

  /** Backfill features. */
  private async backfillFeaturesBase(
    req: BackfillFeaturesRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features:backfill`;
    const body = marshalRequest(req, marshalBackfillFeaturesRequestSchema);
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Backfill features. */
  async backfillFeatures(
    req: BackfillFeaturesRequest,
    options?: CallOptions
  ): Promise<BackfillFeaturesOperation> {
    const op = await this.backfillFeaturesBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new BackfillFeaturesOperation(
      op,
      (req, options) => this.getOperation(req, options),
      (req, options) => this.cancelOperation(req, options)
    );
  }

  /** Batch create materialized features. */
  async batchCreateMaterializedFeatures(
    req: BatchCreateMaterializedFeaturesRequest,
    options?: CallOptions
  ): Promise<BatchCreateMaterializedFeaturesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features:batchCreate`;
    const body = marshalRequest(
      req,
      marshalBatchCreateMaterializedFeaturesRequestSchema
    );
    let resp: BatchCreateMaterializedFeaturesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalBatchCreateMaterializedFeaturesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Cancel an operation. */
  private async cancelOperation(
    req: CancelOperationRequest,
    options?: CallOptions
  ): Promise<void> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/${encodePathVariable(req.name ?? '')}:cancel`;
    const body = marshalRequest(
      {...req, name: undefined},
      marshalCancelOperationRequestSchema
    );
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Create a Feature. */
  async createFeature(
    req: CreateFeatureRequest,
    options?: CallOptions
  ): Promise<Feature> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features`;
    const body =
      req.feature === undefined
        ? 'null'
        : marshalRequest(req.feature, marshalFeatureSchema);
    let resp: Feature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a feature spec. */
  async createFeatureSpec(
    req: CreateFeatureSpecRequest,
    options?: CallOptions
  ): Promise<FeatureSpec> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/feature-specs`;
    const body =
      req.featureSpec === undefined
        ? 'null'
        : marshalRequest(req.featureSpec, marshalFeatureSpecSchema);
    let resp: FeatureSpec | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalFeatureSpecSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Create a Kafka config.
   * During PrPr, Kafka configs can be read and used when creating features under the entire metastore.
   * Only the creator of the Kafka config can delete it.
   */
  async createKafkaConfig(
    req: CreateKafkaConfigRequest,
    options?: CallOptions
  ): Promise<KafkaConfig> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/kafka-configs`;
    const body =
      req.kafkaConfig === undefined
        ? 'null'
        : marshalRequest(req.kafkaConfig, marshalKafkaConfigSchema);
    let resp: KafkaConfig | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalKafkaConfigSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a materialization set. */
  private async createMaterializationSetBase(
    req: CreateMaterializationSetRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialization-sets`;
    const params = new URLSearchParams();
    if (req.requestId !== undefined) {
      params.append('request_id', req.requestId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.materializationSet === undefined
        ? 'null'
        : marshalRequest(
            req.materializationSet,
            marshalMaterializationSetSchema
          );
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'POST',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a materialization set. */
  async createMaterializationSet(
    req: CreateMaterializationSetRequest,
    options?: CallOptions
  ): Promise<CreateMaterializationSetOperation> {
    const op = await this.createMaterializationSetBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new CreateMaterializationSetOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Create a materialized feature. */
  async createMaterializedFeature(
    req: CreateMaterializedFeatureRequest,
    options?: CallOptions
  ): Promise<MaterializedFeature> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features`;
    const body =
      req.materializedFeature === undefined
        ? 'null'
        : marshalRequest(
            req.materializedFeature,
            marshalMaterializedFeatureSchema
          );
    let resp: MaterializedFeature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalMaterializedFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a Stream, a governed UC entity representing an external streaming data source. */
  async createStream(
    req: CreateStreamRequest,
    options?: CallOptions
  ): Promise<Stream> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/streams`;
    const body =
      req.stream === undefined
        ? 'null'
        : marshalRequest(req.stream, marshalStreamSchema);
    let resp: Stream | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalStreamSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Delete a Feature. */
  async deleteFeature(
    req: DeleteFeatureRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.fullName === undefined) {
      throw new Error('path parameter "full_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/${encodePathVariable(req.fullName)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Delete a feature spec. */
  async deleteFeatureSpec(
    req: DeleteFeatureSpecRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/feature-specs/${encodePathVariable(req.name)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Delete a Kafka config.
   * During PrPr, Kafka configs can be read and used when creating features under the entire metastore.
   * Only the creator of the Kafka config can delete it.
   */
  async deleteKafkaConfig(
    req: DeleteKafkaConfigRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/kafka-configs/${encodePathVariable(req.name)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /**
   * Delete a materialization set and every materialized feature in it. The set is gone afterwards,
   * so a later read returns NOT_FOUND and the set id is free to use again.
   */
  private async deleteMaterializationSetBase(
    req: DeleteMaterializationSetRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    if (req.materializationSetId === undefined) {
      throw new Error('path parameter "materialization_set_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialization-sets/${encodePathVariable(req.materializationSetId)}`;
    const params = new URLSearchParams();
    if (req.allowMissing !== undefined) {
      params.append('allow_missing', String(req.allowMissing));
    }
    if (req.requestId !== undefined) {
      params.append('request_id', req.requestId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Delete a materialization set and every materialized feature in it. The set is gone afterwards,
   * so a later read returns NOT_FOUND and the set id is free to use again.
   */
  async deleteMaterializationSet(
    req: DeleteMaterializationSetRequest,
    options?: CallOptions
  ): Promise<DeleteMaterializationSetOperation> {
    const op = await this.deleteMaterializationSetBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new DeleteMaterializationSetOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Delete a materialized feature. */
  async deleteMaterializedFeature(
    req: DeleteMaterializedFeatureRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.materializedFeatureId === undefined) {
      throw new Error('path parameter "materialized_feature_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features/${encodePathVariable(req.materializedFeatureId)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Delete a Stream by its full three-part name (catalog.schema.stream). */
  async deleteStream(
    req: DeleteStreamRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/streams/${encodePathVariable(req.name)}`;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('DELETE', url, headers, callSignal);
      await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
    };
    await executeCall(call, options, timeout);
  }

  /** Get a Feature. */
  async getFeature(
    req: GetFeatureRequest,
    options?: CallOptions
  ): Promise<Feature> {
    if (req.fullName === undefined) {
      throw new Error('path parameter "full_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/${encodePathVariable(req.fullName)}`;
    let resp: Feature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get a feature spec. */
  async getFeatureSpec(
    req: GetFeatureSpecRequest,
    options?: CallOptions
  ): Promise<FeatureSpec> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/feature-specs/${encodePathVariable(req.name)}`;
    let resp: FeatureSpec | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalFeatureSpecSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a Kafka config.
   * During PrPr, Kafka configs can be read and used when creating features under the entire metastore.
   * Only the creator of the Kafka config can delete it.
   */
  async getKafkaConfig(
    req: GetKafkaConfigRequest,
    options?: CallOptions
  ): Promise<KafkaConfig> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/kafka-configs/${encodePathVariable(req.name)}`;
    let resp: KafkaConfig | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalKafkaConfigSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Get a materialization set and the materialized features in it. A set whose materialized
   * feature members have all been deleted is returned with an empty member list.
   */
  async getMaterializationSet(
    req: GetMaterializationSetRequest,
    options?: CallOptions
  ): Promise<MaterializationSet> {
    if (req.materializationSetId === undefined) {
      throw new Error('path parameter "materialization_set_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialization-sets/${encodePathVariable(req.materializationSetId)}`;
    let resp: MaterializationSet | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalMaterializationSetSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get a materialized feature. */
  async getMaterializedFeature(
    req: GetMaterializedFeatureRequest,
    options?: CallOptions
  ): Promise<MaterializedFeature> {
    if (req.materializedFeatureId === undefined) {
      throw new Error('path parameter "materialized_feature_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features/${encodePathVariable(req.materializedFeatureId)}`;
    let resp: MaterializedFeature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalMaterializedFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get an operation. */
  private async getOperation(
    req: GetOperationRequest,
    options?: CallOptions
  ): Promise<Operation> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/${encodePathVariable(req.name ?? '')}`;
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get a Stream by its full three-part name (catalog.schema.stream). */
  async getStream(
    req: GetStreamRequest,
    options?: CallOptions
  ): Promise<Stream> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/streams/${encodePathVariable(req.name)}`;
    let resp: Stream | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalStreamSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** List Features. */
  async listFeatures(
    req: ListFeaturesRequest,
    options?: CallOptions
  ): Promise<ListFeaturesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.catalogName !== undefined) {
      params.append('catalog_name', req.catalogName);
    }
    if (req.schemaName !== undefined) {
      params.append('schema_name', req.schemaName);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListFeaturesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListFeaturesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listFeaturesIter(
    req: ListFeaturesRequest,
    options?: CallOptions
  ): AsyncGenerator<Feature> {
    const pageReq: ListFeaturesRequest = {...req};
    for (;;) {
      const resp = await this.listFeatures(pageReq, options);
      for (const item of resp.features ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /**
   * List Kafka configs.
   * During PrPr, Kafka configs can be read and used when creating features under the entire metastore.
   * Only the creator of the Kafka config can delete it.
   */
  async listKafkaConfigs(
    req: ListKafkaConfigsRequest,
    options?: CallOptions
  ): Promise<ListKafkaConfigsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/kafka-configs`;
    const params = new URLSearchParams();
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListKafkaConfigsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListKafkaConfigsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listKafkaConfigsIter(
    req: ListKafkaConfigsRequest,
    options?: CallOptions
  ): AsyncGenerator<KafkaConfig> {
    const pageReq: ListKafkaConfigsRequest = {...req};
    for (;;) {
      const resp = await this.listKafkaConfigs(pageReq, options);
      for (const item of resp.kafkaConfigs ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** List materialized features. */
  async listMaterializedFeatures(
    req: ListMaterializedFeaturesRequest,
    options?: CallOptions
  ): Promise<ListMaterializedFeaturesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features`;
    const params = new URLSearchParams();
    if (req.featureName !== undefined) {
      params.append('feature_name', req.featureName);
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListMaterializedFeaturesResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(
        respBody,
        unmarshalListMaterializedFeaturesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listMaterializedFeaturesIter(
    req: ListMaterializedFeaturesRequest,
    options?: CallOptions
  ): AsyncGenerator<MaterializedFeature> {
    const pageReq: ListMaterializedFeaturesRequest = {...req};
    for (;;) {
      const resp = await this.listMaterializedFeatures(pageReq, options);
      for (const item of resp.materializedFeatures ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** List Streams under a given catalog.schema parent. */
  async listStreams(
    req: ListStreamsRequest,
    options?: CallOptions
  ): Promise<ListStreamsResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/streams`;
    const params = new URLSearchParams();
    if (req.parent !== undefined) {
      params.append('parent', req.parent);
    }
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: ListStreamsResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers();
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', fullUrl, headers, callSignal);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalListStreamsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  async *listStreamsIter(
    req: ListStreamsRequest,
    options?: CallOptions
  ): AsyncGenerator<Stream> {
    const pageReq: ListStreamsRequest = {...req};
    for (;;) {
      const resp = await this.listStreams(pageReq, options);
      for (const item of resp.streams ?? []) {
        yield item;
      }
      if (resp.nextPageToken === undefined || resp.nextPageToken === '') {
        return;
      }
      pageReq.pageToken = resp.nextPageToken;
    }
  }

  /** Purge materialized feature values for specified entities. */
  private async purgeFeatureEntitiesBase(
    req: PurgeFeatureEntitiesRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features:purgeFeatureEntities`;
    const body = marshalRequest(req, marshalPurgeFeatureEntitiesRequestSchema);
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Purge materialized feature values for specified entities. */
  async purgeFeatureEntities(
    req: PurgeFeatureEntitiesRequest,
    options?: CallOptions
  ): Promise<PurgeFeatureEntitiesOperation> {
    const op = await this.purgeFeatureEntitiesBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new PurgeFeatureEntitiesOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /**
   * Requests materialization of all members of the set.
   * The set must be nonempty and contain only batch materializations.
   * Runs are allowed while automatic scheduling is paused. Requested runs may wait in a
   * queue, subject to queue limits and expiry.
   *
   * Returns a long-running operation that completes when every requested run reaches a terminal
   * state. Success requires all runs and any required online synchronization to succeed.
   * Individual outcomes are available in `MaterializationSetTriggerProgress`.
   *
   * Use `CancelOperation` to request cancellation of this operation's unfinished work.
   * Cancellation is best effort and does not undo completed writes. Online synchronization
   * already in progress may continue.
   *
   * Runs use the features' configured windows and settling delay.
   */
  private async triggerMaterializationSetBase(
    req: TriggerMaterializationSetRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    if (req.materializationSetId === undefined) {
      throw new Error('path parameter "materialization_set_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialization-sets/${encodePathVariable(req.materializationSetId)}/trigger`;
    const body = marshalRequest(
      {...req, materializationSetId: undefined},
      marshalTriggerMaterializationSetRequestSchema
    );
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('POST', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Requests materialization of all members of the set.
   * The set must be nonempty and contain only batch materializations.
   * Runs are allowed while automatic scheduling is paused. Requested runs may wait in a
   * queue, subject to queue limits and expiry.
   *
   * Returns a long-running operation that completes when every requested run reaches a terminal
   * state. Success requires all runs and any required online synchronization to succeed.
   * Individual outcomes are available in `MaterializationSetTriggerProgress`.
   *
   * Use `CancelOperation` to request cancellation of this operation's unfinished work.
   * Cancellation is best effort and does not undo completed writes. Online synchronization
   * already in progress may continue.
   *
   * Runs use the features' configured windows and settling delay.
   */
  async triggerMaterializationSet(
    req: TriggerMaterializationSetRequest,
    options?: CallOptions
  ): Promise<TriggerMaterializationSetOperation> {
    const op = await this.triggerMaterializationSetBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new TriggerMaterializationSetOperation(
      op,
      (req, options) => this.getOperation(req, options),
      (req, options) => this.cancelOperation(req, options)
    );
  }

  /** Update a Feature. */
  async updateFeature(
    req: UpdateFeatureRequest,
    options?: CallOptions
  ): Promise<Feature> {
    if (req.feature?.fullName === undefined) {
      throw new Error('path parameter "full_name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/${encodePathVariable(req.feature.fullName)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(req.feature, marshalFeatureSchema);
    let resp: Feature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Update a Kafka config.
   * During PrPr, Kafka configs can be read and used when creating features under the entire metastore.
   * Only the creator of the Kafka config can delete it.
   */
  async updateKafkaConfig(
    req: UpdateKafkaConfigRequest,
    options?: CallOptions
  ): Promise<KafkaConfig> {
    if (req.kafkaConfig?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/features/kafka-configs/${encodePathVariable(req.kafkaConfig.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(req.kafkaConfig, marshalKafkaConfigSchema);
    let resp: KafkaConfig | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalKafkaConfigSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates a materialization set. Supports changing pause settings and
   * deleting materialized features from the set.
   *
   * Changes are not atomic. Some updates or deletions may succeed even if
   * the operation fails. Individual outcomes are available in
   * `MaterializationSetUpdateProgress`.
   */
  private async updateMaterializationSetBase(
    req: UpdateMaterializationSetRequest,
    options?: CallOptions
  ): Promise<Operation> {
    if (req.requestId === undefined) {
      req = {...req, requestId: crypto.randomUUID()};
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialization-sets/${encodePathVariable(req.materializationSet?.materializationSetId ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    if (req.requestId !== undefined) {
      params.append('request_id', req.requestId);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.materializationSet === undefined
        ? 'null'
        : marshalRequest(
            req.materializationSet,
            marshalMaterializationSetSchema
          );
    let resp: Operation | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalOperationSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Updates a materialization set. Supports changing pause settings and
   * deleting materialized features from the set.
   *
   * Changes are not atomic. Some updates or deletions may succeed even if
   * the operation fails. Individual outcomes are available in
   * `MaterializationSetUpdateProgress`.
   */
  async updateMaterializationSet(
    req: UpdateMaterializationSetRequest,
    options?: CallOptions
  ): Promise<UpdateMaterializationSetOperation> {
    const op = await this.updateMaterializationSetBase(req, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    return new UpdateMaterializationSetOperation(op, (req, options) =>
      this.getOperation(req, options)
    );
  }

  /** Updates a materialized feature. */
  async updateMaterializedFeature(
    req: UpdateMaterializedFeatureRequest,
    options?: CallOptions
  ): Promise<MaterializedFeature> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/materialized-features/${encodePathVariable(req.materializedFeature?.materializedFeatureId ?? '')}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body =
      req.materializedFeature === undefined
        ? 'null'
        : marshalRequest(
            req.materializedFeature,
            marshalMaterializedFeatureSchema
          );
    let resp: MaterializedFeature | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalMaterializedFeatureSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Update a Stream. Only fields listed in `update_mask` are mutated. */
  async updateStream(
    req: UpdateStreamRequest,
    options?: CallOptions
  ): Promise<Stream> {
    if (req.stream?.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/feature-engineering/streams/${encodePathVariable(req.stream.name)}`;
    const params = new URLSearchParams();
    if (req.updateMask !== undefined) {
      params.append('update_mask', req.updateMask.toString());
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    const body = marshalRequest(req.stream, marshalStreamSchema);
    let resp: Stream | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest(
        'PATCH',
        fullUrl,
        headers,
        callSignal,
        body
      );
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalStreamSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class BackfillFeaturesOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>,
    private readonly cancelOperation: (
      req: CancelOperationRequest,
      options?: CallOptions
    ) => Promise<void>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<BackfillOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalBackfillOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<BackfillFeaturesResponse> {
    let result: BackfillFeaturesResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z
        .lazy(() => unmarshalBackfillFeaturesResponseSchema)
        .parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }

  /** Starts asynchronous cancellation on the long-running operation. */
  async cancel(options?: CallOptions): Promise<void> {
    await this.cancelOperation({name: this.operation.name}, options);
  }
}

export class CreateMaterializationSetOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<MaterializationSetOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMaterializationSetOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<MaterializationSet> {
    let result: MaterializationSet | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z
        .lazy(() => unmarshalMaterializationSetSchema)
        .parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class DeleteMaterializationSetOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<MaterializationSetOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMaterializationSetOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<void> {
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }
    };

    await executeWait(call, options);
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class PurgeFeatureEntitiesOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<PurgeFeatureEntitiesMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalPurgeFeatureEntitiesMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<PurgeFeatureEntitiesResponse> {
    let result: PurgeFeatureEntitiesResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z
        .lazy(() => unmarshalPurgeFeatureEntitiesResponseSchema)
        .parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}

export class TriggerMaterializationSetOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>,
    private readonly cancelOperation: (
      req: CancelOperationRequest,
      options?: CallOptions
    ) => Promise<void>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<MaterializationSetOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMaterializationSetOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<TriggerMaterializationSetResponse> {
    let result: TriggerMaterializationSetResponse | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z
        .lazy(() => unmarshalTriggerMaterializationSetResponseSchema)
        .parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }

  /** Starts asynchronous cancellation on the long-running operation. */
  async cancel(options?: CallOptions): Promise<void> {
    await this.cancelOperation({name: this.operation.name}, options);
  }
}

export class UpdateMaterializationSetOperation {
  constructor(
    private operation: Operation,
    private readonly getOperation: (
      req: GetOperationRequest,
      options?: CallOptions
    ) => Promise<Operation>
  ) {}

  /** Returns the server-assigned name of the long-running operation. */
  name(): Promise<string | undefined> {
    return Promise.resolve(this.operation.name);
  }

  /** Returns metadata associated with the long-running operation. */
  metadata(): Promise<MaterializationSetOperationMetadata | undefined> {
    if (this.operation.metadata === undefined) {
      return Promise.resolve(undefined);
    }
    return Promise.resolve(
      z
        .lazy(() => unmarshalMaterializationSetOperationMetadataSchema)
        .parse(this.operation.metadata)
    );
  }

  /**
   * Polls the operation until it completes.
   *
   * Throws if the operation failed.
   */
  async wait(options?: LroOptions): Promise<MaterializationSet> {
    let result: MaterializationSet | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const op = await this.getOperation(
        {
          name: this.operation.name,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );
      if (op.name === undefined || op.name === '') {
        throw new Error('invalid operation response: missing operation name');
      }
      this.operation = op;
      if (op.done === undefined) {
        throw new Error('invalid operation response: missing done field');
      }
      if (!op.done) {
        throw new StillRunningError();
      }

      if (op.result?.$case === 'error') {
        const err = op.result.error;
        const msg =
          err.message !== undefined && err.message !== ''
            ? err.message
            : 'unknown error';
        const errorMsg =
          err.errorCode !== undefined ? `[${err.errorCode}] ${msg}` : msg;
        throw new Error(`operation failed: ${errorMsg}`, {
          cause: err,
        });
      }

      if (op.result?.$case !== 'response') {
        throw new Error('operation completed without a response');
      }

      result = z
        .lazy(() => unmarshalMaterializationSetSchema)
        .parse(op.result.response);
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has completed */
  async done(options?: CallOptions): Promise<boolean> {
    const op = await this.getOperation({name: this.operation.name}, options);
    if (op.name === undefined || op.name === '') {
      throw new Error('invalid operation response: missing operation name');
    }
    this.operation = op;
    if (op.done === undefined) {
      throw new Error('invalid operation response: missing done field');
    }
    return op.done;
  }
}
