// Code generated from API definition by Databricks SDK Generator. DO NOT EDIT.

import type {Options} from '@databricks/sdk-core/ops';
import {execute, retryOn} from '@databricks/sdk-core/ops';
import {ApiError} from '@databricks/sdk-core/apierror';
import type {
  HttpClient,
  HttpRequest,
  HttpResponse,
} from '@databricks/sdk-core/http';
import type {Logger} from '@databricks/sdk-core/logger';
import type {CallOptions} from '@databricks/sdk-options/call';
import type {LroOptions} from '@databricks/sdk-options/lro';
import JSONBig from 'json-bigint';
import type {z} from 'zod';

// JSON codec that writes a bigint as the digits of a JSON number.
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

export interface HttpCallOptions {
  readonly request: HttpRequest;
  readonly httpClient: HttpClient;
  readonly logger: Logger;
}

// The timeout, in milliseconds, of a call that neither the call nor its
// client sets.
const DEFAULT_CALL_TIMEOUT_MS = 5 * 60 * 1000;

/**
 * Runs a call with the public CallOptions. The call has one deadline, which
 * bounds all its attempts and the waits between them: the call's timeout,
 * else the client's, else the default. A timeout of 0 turns it off.
 */
export async function executeCall(
  call: (signal?: AbortSignal) => Promise<void>,
  options: CallOptions | undefined,
  clientTimeout: number | undefined
): Promise<void> {
  const opts: Options = {
    ...(options?.retrier !== undefined && {retrier: options.retrier}),
    ...(options?.rateLimiter !== undefined && {
      rateLimiter: options.rateLimiter,
    }),
    timeout: options?.timeout ?? clientTimeout ?? DEFAULT_CALL_TIMEOUT_MS,
  };
  return execute(options?.signal, call, opts);
}

/**
 * Sentinel thrown by a polling call to signal that the operation has not
 * yet reached a terminal state. {@link executeWait} treats this error as
 * retriable; any other error aborts the wait.
 */
export class StillRunningError extends Error {}

/**
 * Polls until the call returns without throwing {@link StillRunningError}.
 * Abort and overall-deadline behavior come from the supplied LroOptions.
 * When the next poll can't start before the timeout, the wait throws a
 * TimeoutError at once.
 */
export async function executeWait(
  call: (signal?: AbortSignal) => Promise<void>,
  options?: LroOptions
): Promise<void> {
  const opts: Options = {
    ...(options?.timeout !== undefined && {timeout: options.timeout}),
    retrier: () =>
      retryOn({}, (err: Error) => err instanceof StillRunningError),
  };
  try {
    await execute(options?.signal, call, opts);
  } catch (err: unknown) {
    // execute throws the last poll's error when the wait before the next poll
    // reaches the timeout. StillRunningError is internal, so the caller gets
    // the error that the timeout's signal gives instead.
    if (err instanceof StillRunningError) {
      throw new DOMException(
        'The operation was aborted due to timeout',
        'TimeoutError'
      );
    }
    throw err;
  }
}

async function readAll(
  body: ReadableStream<Uint8Array> | null
): Promise<Uint8Array> {
  if (body === null) {
    return new Uint8Array(0);
  }
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const {done, value} = await reader.read();
    if (done) {
      break;
    }
    chunks.push(value);
  }
  const totalLength = chunks.reduce((acc, chunk) => acc + chunk.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}

export async function executeHttpCall(
  opts: HttpCallOptions
): Promise<Uint8Array> {
  opts.logger.debug('HTTP request', {
    method: opts.request.method,
    url: opts.request.url,
  });

  let resp: HttpResponse;
  try {
    resp = await opts.httpClient.send(opts.request);
  } catch (e: unknown) {
    opts.logger.debug('HTTP request failed');
    throw e;
  }

  const body = await readAll(resp.body);

  opts.logger.debug('HTTP response', {
    statusCode: resp.statusCode,
    body: new TextDecoder().decode(body),
  });

  const apiErr = ApiError.fromHttpError(resp.statusCode, resp.headers, body);
  if (apiErr !== undefined) {
    throw apiErr;
  }

  return body;
}

export function buildHttpRequest(
  method: string,
  url: string,
  headers: Headers,
  signal?: AbortSignal,
  body?: string | ReadableStream<Uint8Array>
): HttpRequest {
  const req: HttpRequest = {url, method, headers};
  if (body !== undefined) {
    req.body = body;
  }
  if (signal !== undefined) {
    req.signal = signal;
  }
  return req;
}

export function parseResponse<T>(body: Uint8Array, schema: z.ZodType<T>): T {
  const text = new TextDecoder().decode(body);
  // 204 responses return an empty body; treat as `{}`.
  const parsed: unknown = text === '' ? {} : parseJson(text);
  return schema.parse(parsed);
}

export function marshalRequest(data: unknown, schema: z.ZodType): string {
  return jsonBigint.stringify(schema.parse(data));
}

export function flattenQueryParams(
  prefix: string,
  value: unknown,
  params: URLSearchParams
): void {
  if (value === null || value === undefined) {
    return;
  }
  if (Array.isArray(value)) {
    // arrays of objects are not yet supported
    for (const item of value) {
      params.append(prefix, String(item));
    }
  } else if (typeof value === 'object') {
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      flattenQueryParams(`${prefix}.${key}`, val, params);
    }
  } else if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'bigint'
  ) {
    params.append(prefix, String(value));
  } else {
    throw new Error(`Unsupported query parameter type: ${typeof value}`);
  }
}

/**
 * Encodes a single-segment path variable for use in a URL. "/" stays a path
 * separator, unreserved characters and !$&'()*+,;=:@ stay unchanged, and every
 * other character is percent-encoded as UTF-8 with upper-case hex digits.
 */
export function encodePathVariable(value: string | number): string {
  // A number is accepted because an untyped caller could pass one to the
  // template interpolation this helper replaced. encodeURIComponent rejects a
  // lone surrogate, so toWellFormed() replaces it with U+FFFD, as the URL
  // parser does.
  return String(value)
    .toWellFormed()
    .split('/')
    .map(segment =>
      encodeURIComponent(segment).replace(
        /%(?:24|26|2B|2C|3A|3B|3D|40)/g,
        encoded => decodeURIComponent(encoded)
      )
    )
    .join('/');
}

/**
 * Sends an HTTP request and checks for API errors. On non-2xx responses the
 * body is buffered and parsed into an ApiError. On 2xx the raw HttpResponse
 * is returned with the body stream untouched.
 */
export async function sendAndCheckError(
  opts: HttpCallOptions
): Promise<HttpResponse> {
  opts.logger.debug('HTTP request', {
    method: opts.request.method,
    url: opts.request.url,
  });

  let resp: HttpResponse;
  try {
    resp = await opts.httpClient.send(opts.request);
  } catch (e: unknown) {
    opts.logger.debug('HTTP request failed');
    throw e;
  }

  opts.logger.debug('HTTP response', {statusCode: resp.statusCode});

  if (resp.statusCode < 200 || resp.statusCode >= 300) {
    const body = await readAll(resp.body);
    const apiErr = ApiError.fromHttpError(resp.statusCode, resp.headers, body);
    if (apiErr !== undefined) {
      throw apiErr;
    }
    throw new Error(`unexpected HTTP status ${String(resp.statusCode)}`);
  }

  return resp;
}

// The timeout, in milliseconds, of an upload from a stream that neither the
// call nor its client sets. An upload can send a body of any size, which a
// short default would cut off.
const DEFAULT_UPLOAD_TIMEOUT_MS = 60 * 60 * 1000;

/**
 * Runs a call that uploads its body from a stream, with the call's timeout,
 * else the client's, and the call's rate limiter. A stream gives its bytes
 * only once, so the call has no retries.
 */
export async function executeStreamingRequestCall(
  call: (signal?: AbortSignal) => Promise<void>,
  options: CallOptions | undefined,
  clientTimeout: number | undefined
): Promise<void> {
  const opts: Options = {
    ...(options?.rateLimiter !== undefined && {
      rateLimiter: options.rateLimiter,
    }),
    timeout: options?.timeout ?? clientTimeout ?? DEFAULT_UPLOAD_TIMEOUT_MS,
  };
  return execute(options?.signal, call, opts);
}

/**
 * Runs a call whose response body is returned as a stream, as
 * {@link executeCall} does, except that the deadline and the caller's signal
 * only apply until a successful response arrives. After that the caller owns
 * the stream: they read it at their own pace, and cancel it to stop. A call
 * that fails aborts its request.
 */
export async function executeStreamingResponseCall(
  call: (signal?: AbortSignal) => Promise<void>,
  options: CallOptions | undefined,
  clientTimeout: number | undefined
): Promise<void> {
  const request = new AbortController();
  const attempt = async (signal?: AbortSignal): Promise<void> => {
    if (signal === undefined) {
      return call(request.signal);
    }
    const abort = (): void => {
      request.abort(signal.reason);
    };
    if (signal.aborted) {
      abort();
    }
    // Forward the call's signal only while the attempt waits for its response.
    signal.addEventListener('abort', abort, {once: true});
    try {
      await call(request.signal);
    } finally {
      signal.removeEventListener('abort', abort);
    }
  };
  try {
    await executeCall(attempt, options, clientTimeout);
  } catch (err: unknown) {
    // A call can fail after its response arrived, such as on a header that
    // doesn't parse, and the abort releases that response's body. Retried
    // attempts share the request, so it aborts only once the call fails.
    request.abort(err);
    throw err;
  }
}
