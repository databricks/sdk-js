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
  sendAndCheckError,
  executeStreamingResponseCall,
  marshalRequest,
  parseResponse,
  executeWait,
  StillRunningError,
} from './utils';
import pkgJson from '../../package.json' with {type: 'json'};
import type {
  DownloadMessageAttachmentVisualizationRequest,
  DownloadMessageAttachmentVisualizationResponse,
  GenieCancelResponseRequest,
  GenieCreateConversationMessageRequest,
  GenieCreateEvalRunRequest,
  GenieCreateMessageCommentRequest,
  GenieCreateSpaceRequest,
  GenieDeleteConversationMessageRequest,
  GenieDeleteConversationRequest,
  GenieEvalResultDetails,
  GenieEvalRunResponse,
  GenieExecuteMessageAttachmentQueryRequest,
  GenieExecuteMessageQueryRequest,
  GenieGenerateDownloadFullQueryResultRequest,
  GenieGenerateDownloadFullQueryResultResponse,
  GenieGetConversationMessageRequest,
  GenieGetDownloadFullQueryResultRequest,
  GenieGetDownloadFullQueryResultResponse,
  GenieGetEvalResultDetailsRequest,
  GenieGetEvalRunRequest,
  GenieGetMessageAttachmentQueryResultRequest,
  GenieGetMessageQueryResultRequest,
  GenieGetMessageQueryResultResponse,
  GenieGetQueryResultByAttachmentRequest,
  GenieGetSpaceRequest,
  GenieListConversationCommentsRequest,
  GenieListConversationCommentsResponse,
  GenieListConversationMessagesRequest,
  GenieListConversationMessagesResponse,
  GenieListConversationsRequest,
  GenieListConversationsResponse,
  GenieListEvalResultsRequest,
  GenieListEvalResultsResponse,
  GenieListEvalRunsRequest,
  GenieListEvalRunsResponse,
  GenieListMessageCommentsRequest,
  GenieListMessageCommentsResponse,
  GenieListSpacesRequest,
  GenieListSpacesResponse,
  GenieMessage,
  GenieMessageComment,
  GenieSendMessageFeedbackRequest,
  GenieSpace,
  GenieStartConversationRequest,
  GenieStartConversationResponse,
  GenieTrashSpaceRequest,
  GenieUpdateSpaceRequest,
} from './model';
import {
  MessageStatus_MessageStatus,
  marshalGenieCancelResponseRequestSchema,
  marshalGenieCreateConversationMessageRequestSchema,
  marshalGenieCreateEvalRunRequestSchema,
  marshalGenieCreateMessageCommentRequestSchema,
  marshalGenieCreateSpaceRequestSchema,
  marshalGenieExecuteMessageAttachmentQueryRequestSchema,
  marshalGenieExecuteMessageQueryRequestSchema,
  marshalGenieGenerateDownloadFullQueryResultRequestSchema,
  marshalGenieSendMessageFeedbackRequestSchema,
  marshalGenieStartConversationRequestSchema,
  marshalGenieUpdateSpaceRequestSchema,
  unmarshalGenieEvalResultDetailsSchema,
  unmarshalGenieEvalRunResponseSchema,
  unmarshalGenieGenerateDownloadFullQueryResultResponseSchema,
  unmarshalGenieGetDownloadFullQueryResultResponseSchema,
  unmarshalGenieGetMessageQueryResultResponseSchema,
  unmarshalGenieListConversationCommentsResponseSchema,
  unmarshalGenieListConversationMessagesResponseSchema,
  unmarshalGenieListConversationsResponseSchema,
  unmarshalGenieListEvalResultsResponseSchema,
  unmarshalGenieListEvalRunsResponseSchema,
  unmarshalGenieListMessageCommentsResponseSchema,
  unmarshalGenieListSpacesResponseSchema,
  unmarshalGenieMessageCommentSchema,
  unmarshalGenieMessageSchema,
  unmarshalGenieSpaceSchema,
  unmarshalGenieStartConversationResponseSchema,
} from './model';

// Package identity segment for this client to be used in the User-Agent header.
const PACKAGE_SEGMENT = {
  key: 'sdk-js-' + pkgJson.name.replace(/^@[^/]+\/sdk-/, ''),
  value: pkgJson.version,
};

export class GenieClient {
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

  /** Creates a Genie space from a serialized payload. */
  async createSpace(
    req: GenieCreateSpaceRequest,
    options?: CallOptions
  ): Promise<GenieSpace> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces`;
    const body = marshalRequest(req, marshalGenieCreateSpaceRequestSchema);
    let resp: GenieSpace | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieSpaceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Download a rendered image of a message visualization attachment.
   * The response body is the raw PNG image, not a JSON payload.
   * This is only available if the attachment is a visualization and the message status is `COMPLETED`.
   */
  async downloadMessageAttachmentVisualization(
    req: DownloadMessageAttachmentVisualizationRequest,
    options?: CallOptions
  ): Promise<DownloadMessageAttachmentVisualizationResponse> {
    if (req.name === undefined) {
      throw new Error('path parameter "name" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/${encodePathVariable(req.name)}/download-visualization`;
    let resp: DownloadMessageAttachmentVisualizationResponse | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({Accept: 'application/octet-stream'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('GET', url, headers, callSignal);
      const httpResp = await sendAndCheckError({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = {
        contents: httpResp.body ?? undefined,
      };
    };
    await executeStreamingResponseCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Cancels an in-flight agent-mode response. `response_id` is the id returned in the
   * `response.created` event from the agent-mode responses endpoint. The response stops at
   * the next agent boundary and its terminal state is returned.
   */
  async genieCancelResponse(
    req: GenieCancelResponseRequest,
    options?: CallOptions
  ): Promise<GenieMessage> {
    if (req.agentId === undefined) {
      throw new Error('path parameter "agent_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.responseId === undefined) {
      throw new Error('path parameter "response_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/agents/${encodePathVariable(req.agentId)}/conversations/${encodePathVariable(req.conversationId)}/responses/${encodePathVariable(req.responseId)}/cancel`;
    const body = marshalRequest(
      {
        ...req,
        agentId: undefined,
        conversationId: undefined,
        responseId: undefined,
      },
      marshalGenieCancelResponseRequestSchema
    );
    let resp: GenieMessage | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieMessageSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Sends a new message in a chat-mode [conversation](:method:genie/startconversation).
   * The AI response uses all previously created messages in the conversation to respond.
   * The message is processed asynchronously. Poll [Get a conversation message](:method:genie/getmessage)
   * until its `status` is `COMPLETED`, `FAILED`, or `CANCELLED`.
   */
  private async genieCreateConversationMessageBase(
    req: GenieCreateConversationMessageRequest,
    options?: CallOptions
  ): Promise<GenieMessage> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages`;
    const body = marshalRequest(
      {...req, spaceId: undefined, conversationId: undefined},
      marshalGenieCreateConversationMessageRequestSchema
    );
    let resp: GenieMessage | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieMessageSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Sends a new message in a chat-mode [conversation](:method:genie/startconversation).
   * The AI response uses all previously created messages in the conversation to respond.
   * The message is processed asynchronously. Poll [Get a conversation message](:method:genie/getmessage)
   * until its `status` is `COMPLETED`, `FAILED`, or `CANCELLED`.
   */
  async genieCreateConversationMessage(
    req: GenieCreateConversationMessageRequest,
    options?: CallOptions
  ): Promise<GenieCreateConversationMessageWaiter> {
    if (req.conversationId === undefined) {
      throw new Error(
        'request field conversationId required for polling is missing'
      );
    }
    if (req.spaceId === undefined) {
      throw new Error('request field spaceId required for polling is missing');
    }
    const resp = await this.genieCreateConversationMessageBase(req, options);
    if (resp.messageId === undefined) {
      throw new Error(
        'response field messageId required for polling is missing'
      );
    }
    return new GenieCreateConversationMessageWaiter(
      this,
      resp.messageId,
      req.conversationId,
      req.spaceId
    );
  }

  /**
   * Starts a benchmark evaluation run that asks Genie each selected benchmark question in a Genie space and
   * compares every response with the benchmark SQL. The run executes asynchronously: the response is the new
   * run with its current status. If it is still running, poll with the get method until the status is terminal.
   */
  async genieCreateEvalRun(
    req: GenieCreateEvalRunRequest,
    options?: CallOptions
  ): Promise<GenieEvalRunResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/eval-runs`;
    const body = marshalRequest(
      {...req, spaceId: undefined},
      marshalGenieCreateEvalRunRequestSchema
    );
    let resp: GenieEvalRunResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieEvalRunResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Create a comment on a conversation message. */
  async genieCreateMessageComment(
    req: GenieCreateMessageCommentRequest,
    options?: CallOptions
  ): Promise<GenieMessageComment> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/comments`;
    const body = marshalRequest(
      {
        ...req,
        spaceId: undefined,
        conversationId: undefined,
        messageId: undefined,
      },
      marshalGenieCreateMessageCommentRequestSchema
    );
    let resp: GenieMessageComment | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieMessageCommentSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Deletes a conversation and all of its messages. Users can delete their own conversations.
   * Deleting another user's conversation requires at least CAN MANAGE permission on the space.
   */
  async genieDeleteConversation(
    req: GenieDeleteConversationRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}`;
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

  /** Delete a conversation message. */
  async genieDeleteConversationMessage(
    req: GenieDeleteConversationMessageRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}`;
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

  /** Execute the SQL for a message query attachment. Use this API when the query attachment has expired and needs to be re-executed. */
  async genieExecuteMessageAttachmentQuery(
    req: GenieExecuteMessageAttachmentQueryRequest,
    options?: CallOptions
  ): Promise<GenieGetMessageQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    if (req.attachmentId === undefined) {
      throw new Error('path parameter "attachment_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/attachments/${encodePathVariable(req.attachmentId)}/execute-query`;
    const body = marshalRequest(
      {
        ...req,
        spaceId: undefined,
        conversationId: undefined,
        messageId: undefined,
        attachmentId: undefined,
      },
      marshalGenieExecuteMessageAttachmentQueryRequestSchema
    );
    let resp: GenieGetMessageQueryResultResponse | undefined;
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
        unmarshalGenieGetMessageQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** DEPRECATED: Use [Execute Message Attachment Query](:method:genie/executemessageattachmentquery) instead. */
  async genieExecuteMessageQuery(
    req: GenieExecuteMessageQueryRequest,
    options?: CallOptions
  ): Promise<GenieGetMessageQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/execute-query`;
    const body = marshalRequest(
      {
        ...req,
        spaceId: undefined,
        conversationId: undefined,
        messageId: undefined,
      },
      marshalGenieExecuteMessageQueryRequestSchema
    );
    let resp: GenieGetMessageQueryResultResponse | undefined;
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
        unmarshalGenieGetMessageQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Initiates a new SQL execution and returns a `download_id` and `download_id_signature` that you can use to track the progress of the download.
   * The query result is stored in an external link and can be retrieved using the [Get Download Full Query Result](:method:genie/getdownloadfullqueryresult) API.
   * Both `download_id` and `download_id_signature` must be provided when calling the Get endpoint.
   *
   * ----
   *
   * ### **Warning: Databricks strongly recommends that you protect the URLs that are returned by the `EXTERNAL_LINKS` disposition.**
   *
   * When you use the `EXTERNAL_LINKS` disposition, a short-lived cloud-storage URL is generated to download the
   * results. The URL contains temporary access credentials, so protect it and do not set an `Authorization` header in
   * the download request.
   *
   *
   *
   *
   *
   * See [Execute Statement](:method:statementexecution/executestatement) for more details.
   *
   * ----
   */
  async genieGenerateDownloadFullQueryResult(
    req: GenieGenerateDownloadFullQueryResultRequest,
    options?: CallOptions
  ): Promise<GenieGenerateDownloadFullQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    if (req.attachmentId === undefined) {
      throw new Error('path parameter "attachment_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/attachments/${encodePathVariable(req.attachmentId)}/downloads`;
    const body = marshalRequest(
      {
        ...req,
        spaceId: undefined,
        conversationId: undefined,
        messageId: undefined,
        attachmentId: undefined,
      },
      marshalGenieGenerateDownloadFullQueryResultRequestSchema
    );
    let resp: GenieGenerateDownloadFullQueryResultResponse | undefined;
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
        unmarshalGenieGenerateDownloadFullQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets a message from a chat-mode or agent-mode conversation.
   * For a complete agent-mode transcript, use the List conversation items endpoint.
   */
  async genieGetConversationMessage(
    req: GenieGetConversationMessageRequest,
    options?: CallOptions
  ): Promise<GenieMessage> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}`;
    let resp: GenieMessage | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieMessageSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * After [Generating a Full Query Result Download](:method:genie/generatedownloadfullqueryresult) and successfully receiving a `download_id` and `download_id_signature`, use this API to poll the download progress.
   * Both `download_id` and `download_id_signature` are required to call this endpoint.
   * When the download is complete, the API returns the result in the `EXTERNAL_LINKS` disposition, containing one or more external links to the query result files.
   *
   * ----
   *
   * ### **Warning: Databricks strongly recommends that you protect the URLs that are returned by the `EXTERNAL_LINKS` disposition.**
   *
   * When you use the `EXTERNAL_LINKS` disposition, a short-lived cloud-storage URL is generated to download the
   * results. The URL contains temporary access credentials, so protect it and do not set an `Authorization` header in
   * the download request.
   *
   *
   *
   *
   *
   * See [Execute Statement](:method:statementexecution/executestatement) for more details.
   *
   * ----
   */
  async genieGetDownloadFullQueryResult(
    req: GenieGetDownloadFullQueryResultRequest,
    options?: CallOptions
  ): Promise<GenieGetDownloadFullQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    if (req.attachmentId === undefined) {
      throw new Error('path parameter "attachment_id" is required');
    }
    if (req.downloadId === undefined) {
      throw new Error('path parameter "download_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/attachments/${encodePathVariable(req.attachmentId)}/downloads/${encodePathVariable(req.downloadId)}`;
    const params = new URLSearchParams();
    if (req.downloadIdSignature !== undefined) {
      params.append('download_id_signature', req.downloadIdSignature);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieGetDownloadFullQueryResultResponse | undefined;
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
        unmarshalGenieGetDownloadFullQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the full result for one benchmark question in an evaluation run: its assessment and the reasons for
   * it, Genie's response with the SQL execution result, and the expected response from the benchmark. The
   * result must belong to the given run.
   */
  async genieGetEvalResultDetails(
    req: GenieGetEvalResultDetailsRequest,
    options?: CallOptions
  ): Promise<GenieEvalResultDetails> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.evalRunId === undefined) {
      throw new Error('path parameter "eval_run_id" is required');
    }
    if (req.resultId === undefined) {
      throw new Error('path parameter "result_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/eval-runs/${encodePathVariable(req.evalRunId)}/results/${encodePathVariable(req.resultId)}`;
    let resp: GenieEvalResultDetails | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieEvalResultDetailsSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the current status and summary counts of a benchmark evaluation run. Poll this method until
   * `eval_run_status` is terminal: DONE, EVALUATION_CANCELLED or EVALUATION_TIMEOUT.
   */
  async genieGetEvalRun(
    req: GenieGetEvalRunRequest,
    options?: CallOptions
  ): Promise<GenieEvalRunResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.evalRunId === undefined) {
      throw new Error('path parameter "eval_run_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/eval-runs/${encodePathVariable(req.evalRunId)}`;
    let resp: GenieEvalRunResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieEvalRunResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Gets the result of the SQL query in a message's query attachment.
   * The result is available only while the message status is `EXECUTING_QUERY` or `COMPLETED`.
   */
  async genieGetMessageAttachmentQueryResult(
    req: GenieGetMessageAttachmentQueryResultRequest,
    options?: CallOptions
  ): Promise<GenieGetMessageQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    if (req.attachmentId === undefined) {
      throw new Error('path parameter "attachment_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/attachments/${encodePathVariable(req.attachmentId)}/query-result`;
    let resp: GenieGetMessageQueryResultResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalGenieGetMessageQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** DEPRECATED: Use [Get Message Attachment Query Result](:method:genie/getmessageattachmentqueryresult) instead. */
  async genieGetMessageQueryResult(
    req: GenieGetMessageQueryResultRequest,
    options?: CallOptions
  ): Promise<GenieGetMessageQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/query-result`;
    let resp: GenieGetMessageQueryResultResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalGenieGetMessageQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** DEPRECATED: Use [Get Message Attachment Query Result](:method:genie/getmessageattachmentqueryresult) instead. */
  async genieGetQueryResultByAttachment(
    req: GenieGetQueryResultByAttachmentRequest,
    options?: CallOptions
  ): Promise<GenieGetMessageQueryResultResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    if (req.attachmentId === undefined) {
      throw new Error('path parameter "attachment_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/query-result/${encodePathVariable(req.attachmentId)}`;
    let resp: GenieGetMessageQueryResultResponse | undefined;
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
      resp = parseResponse(
        respBody,
        unmarshalGenieGetMessageQueryResultResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Get details of a Genie Space. */
  async genieGetSpace(
    req: GenieGetSpaceRequest,
    options?: CallOptions
  ): Promise<GenieSpace> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}`;
    const params = new URLSearchParams();
    if (req.includeSerializedSpace !== undefined) {
      params.append(
        'include_serialized_space',
        String(req.includeSerializedSpace)
      );
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieSpace | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieSpaceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** List all comments across all messages in a conversation. */
  async genieListConversationComments(
    req: GenieListConversationCommentsRequest,
    options?: CallOptions
  ): Promise<GenieListConversationCommentsResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/list-comments`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListConversationCommentsResponse | undefined;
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
        unmarshalGenieListConversationCommentsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists messages in a chat-mode or agent-mode conversation.
   * Agent-mode messages are returned as GenieMessage projections. Use the List conversation items
   * endpoint for the complete reasoning and tool-call history.
   */
  async genieListConversationMessages(
    req: GenieListConversationMessagesRequest,
    options?: CallOptions
  ): Promise<GenieListConversationMessagesResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListConversationMessagesResponse | undefined;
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
        unmarshalGenieListConversationMessagesResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the conversations in a Genie space. By default the list contains only the caller's own
   * conversations, ordered by most recent activity. With `include_all`, it contains every user's
   * conversations in the space, ordered by creation time with the newest first.
   */
  async genieListConversations(
    req: GenieListConversationsRequest,
    options?: CallOptions
  ): Promise<GenieListConversationsResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    if (req.includeAll !== undefined) {
      params.append('include_all', String(req.includeAll));
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListConversationsResponse | undefined;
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
        unmarshalGenieListConversationsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Lists the results of a benchmark evaluation run, one per benchmark question. Each entry carries the result
   * status and a snapshot of the question and benchmark answer; the assessment and Genie's response are
   * available through the result details method.
   */
  async genieListEvalResults(
    req: GenieListEvalResultsRequest,
    options?: CallOptions
  ): Promise<GenieListEvalResultsResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.evalRunId === undefined) {
      throw new Error('path parameter "eval_run_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/eval-runs/${encodePathVariable(req.evalRunId)}/results`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListEvalResultsResponse | undefined;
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
        unmarshalGenieListEvalResultsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists the benchmark evaluation runs in a Genie space with the current status and summary counts of each run. */
  async genieListEvalRuns(
    req: GenieListEvalRunsRequest,
    options?: CallOptions
  ): Promise<GenieListEvalRunsResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/eval-runs`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListEvalRunsResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieListEvalRunsResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** List comments on a specific conversation message. */
  async genieListMessageComments(
    req: GenieListMessageCommentsRequest,
    options?: CallOptions
  ): Promise<GenieListMessageCommentsResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/comments`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListMessageCommentsResponse | undefined;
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
        unmarshalGenieListMessageCommentsResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Lists the Genie spaces that the caller can access, most recently updated first. */
  async genieListSpaces(
    req: GenieListSpacesRequest,
    options?: CallOptions
  ): Promise<GenieListSpacesResponse> {
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces`;
    const params = new URLSearchParams();
    if (req.pageSize !== undefined) {
      params.append('page_size', String(req.pageSize));
    }
    if (req.pageToken !== undefined) {
      params.append('page_token', req.pageToken);
    }
    params.sort();
    const query = params.toString();
    const fullUrl = query !== '' ? `${url}?${query}` : url;
    let resp: GenieListSpacesResponse | undefined;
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
      resp = parseResponse(respBody, unmarshalGenieListSpacesResponseSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /** Sends feedback for a message in a chat-mode or agent-mode conversation. */
  async genieSendMessageFeedback(
    req: GenieSendMessageFeedbackRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    if (req.conversationId === undefined) {
      throw new Error('path parameter "conversation_id" is required');
    }
    if (req.messageId === undefined) {
      throw new Error('path parameter "message_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/conversations/${encodePathVariable(req.conversationId)}/messages/${encodePathVariable(req.messageId)}/feedback`;
    const body = marshalRequest(
      {
        ...req,
        spaceId: undefined,
        conversationId: undefined,
        messageId: undefined,
      },
      marshalGenieSendMessageFeedbackRequestSchema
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

  /**
   * Starts a new chat-mode conversation and sends its first message.
   * The message is processed asynchronously. Poll [Get a conversation message](:method:genie/getmessage)
   * until its `status` is `COMPLETED`, `FAILED`, or `CANCELLED`.
   */
  private async genieStartConversationBase(
    req: GenieStartConversationRequest,
    options?: CallOptions
  ): Promise<GenieStartConversationResponse> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}/start-conversation`;
    const body = marshalRequest(
      {...req, spaceId: undefined},
      marshalGenieStartConversationRequestSchema
    );
    let resp: GenieStartConversationResponse | undefined;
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
        unmarshalGenieStartConversationResponseSchema
      );
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }

  /**
   * Starts a new chat-mode conversation and sends its first message.
   * The message is processed asynchronously. Poll [Get a conversation message](:method:genie/getmessage)
   * until its `status` is `COMPLETED`, `FAILED`, or `CANCELLED`.
   */
  async genieStartConversation(
    req: GenieStartConversationRequest,
    options?: CallOptions
  ): Promise<GenieStartConversationWaiter> {
    if (req.spaceId === undefined) {
      throw new Error('request field spaceId required for polling is missing');
    }
    const resp = await this.genieStartConversationBase(req, options);
    if (resp.messageId === undefined) {
      throw new Error(
        'response field messageId required for polling is missing'
      );
    }
    if (resp.conversationId === undefined) {
      throw new Error(
        'response field conversationId required for polling is missing'
      );
    }
    return new GenieStartConversationWaiter(
      this,
      resp.messageId,
      resp.conversationId,
      req.spaceId
    );
  }

  /** Move a Genie Space to the trash. */
  async genieTrashSpace(
    req: GenieTrashSpaceRequest,
    options?: CallOptions
  ): Promise<void> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}`;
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
   * Updates a Genie space. Replaces the whole configuration when `serialized_space` is set and
   * changes the title, description, warehouse or folder when those fields are set; omitted fields
   * keep their current values.
   */
  async updateSpace(
    req: GenieUpdateSpaceRequest,
    options?: CallOptions
  ): Promise<GenieSpace> {
    if (req.spaceId === undefined) {
      throw new Error('path parameter "space_id" is required');
    }
    const {host, workspaceId, httpClient, timeout} = await this.resolveConfig();
    const url = `${host}/api/2.0/genie/spaces/${encodePathVariable(req.spaceId)}`;
    const body = marshalRequest(
      {...req, spaceId: undefined},
      marshalGenieUpdateSpaceRequestSchema
    );
    let resp: GenieSpace | undefined;
    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const headers = new Headers({'Content-Type': 'application/json'});
      if (workspaceId !== undefined && workspaceId !== '') {
        headers.set('X-Databricks-Workspace-Id', workspaceId);
      }
      const httpReq = buildHttpRequest('PATCH', url, headers, callSignal, body);
      const respBody = await executeHttpCall({
        request: httpReq,
        httpClient,
        logger: this.logger,
      });
      resp = parseResponse(respBody, unmarshalGenieSpaceSchema);
    };
    await executeCall(call, options, timeout);
    if (resp === undefined) {
      throw new Error('operation completed without a result.');
    }
    return resp;
  }
}

export class GenieCreateConversationMessageWaiter {
  constructor(
    private readonly client: GenieClient,
    readonly messageId: string,
    readonly conversationId: string,
    readonly spaceId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GenieMessage> {
    let result: GenieMessage | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.genieGetConversationMessage(
        {
          messageId: this.messageId,
          conversationId: this.conversationId,
          spaceId: this.spaceId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case MessageStatus_MessageStatus.COMPLETED:
          result = pollResp;
          return;
        case MessageStatus_MessageStatus.FAILED: {
          const msg = '(no message)';
          throw new Error(`terminal state ${status}: ${msg}`);
        }
        default:
          throw new StillRunningError();
      }
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has reached a terminal state. */
  async done(options?: CallOptions): Promise<boolean> {
    const pollResp = await this.client.genieGetConversationMessage(
      {
        messageId: this.messageId,
        conversationId: this.conversationId,
        spaceId: this.spaceId,
      },
      options
    );

    const status = pollResp.status;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case MessageStatus_MessageStatus.COMPLETED:
      case MessageStatus_MessageStatus.FAILED:
        return true;
      default:
        return false;
    }
  }
}

export class GenieStartConversationWaiter {
  constructor(
    private readonly client: GenieClient,
    readonly messageId: string,
    readonly conversationId: string,
    readonly spaceId: string
  ) {}

  /**
   * Polls until the operation reaches a terminal state.
   *
   * Throws if a failure state is reached.
   */
  async wait(options?: LroOptions): Promise<GenieMessage> {
    let result: GenieMessage | undefined;

    const call = async (callSignal?: AbortSignal): Promise<void> => {
      const pollResp = await this.client.genieGetConversationMessage(
        {
          messageId: this.messageId,
          conversationId: this.conversationId,
          spaceId: this.spaceId,
        },
        callSignal !== undefined ? {signal: callSignal} : undefined
      );

      const status = pollResp.status;
      if (status === undefined) {
        throw new Error('response missing required status field');
      }

      switch (status) {
        case MessageStatus_MessageStatus.COMPLETED:
          result = pollResp;
          return;
        case MessageStatus_MessageStatus.FAILED: {
          const msg = '(no message)';
          throw new Error(`terminal state ${status}: ${msg}`);
        }
        default:
          throw new StillRunningError();
      }
    };

    await executeWait(call, options);
    if (result === undefined) {
      throw new Error('operation completed without a result.');
    }
    return result;
  }

  /** Checks whether the operation has reached a terminal state. */
  async done(options?: CallOptions): Promise<boolean> {
    const pollResp = await this.client.genieGetConversationMessage(
      {
        messageId: this.messageId,
        conversationId: this.conversationId,
        spaceId: this.spaceId,
      },
      options
    );

    const status = pollResp.status;
    if (status === undefined) {
      throw new Error('response missing required status field');
    }

    switch (status) {
      case MessageStatus_MessageStatus.COMPLETED:
      case MessageStatus_MessageStatus.FAILED:
        return true;
      default:
        return false;
    }
  }
}
