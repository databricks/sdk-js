/**
 * HTTP transport primitives. Defines the {@link HttpClient} interface and a
 * {@link newFetchHttpClient} implementation backed by the Fetch API.
 *
 * @module
 */

/** HttpRequest represents an outgoing HTTP request. */
export interface HttpRequest {
  /** The URL to send the request to. */
  url: string;

  /** The HTTP method (GET, POST, etc.). */
  method: string;

  /** The request headers. */
  headers: Headers;

  /** The request body. */
  body?: string | ArrayBuffer | Uint8Array | ReadableStream<Uint8Array> | null;

  /** An optional signal to abort the request. */
  signal?: AbortSignal;
}

/** HttpResponse represents the response from an HTTP request. */
export interface HttpResponse {
  /** The HTTP status code. */
  statusCode: number;

  /** The response headers. */
  headers: Headers;

  /** The raw response body stream. */
  body: ReadableStream<Uint8Array> | null;
}

/**
 * HttpClient sends HTTP requests and returns responses.
 */
export interface HttpClient {
  /** Sends an HTTP request and returns the response. */
  send(request: HttpRequest): Promise<HttpResponse>;
}

// Node.js's fetch cancels an unread body once its Response is garbage
// collected, so a body read after a pause comes back empty with no error.
const responsesByBody = new WeakMap<ReadableStream<Uint8Array>, Response>();

// Cancels fetch's body once the caller drops the stream over it, which aborts
// the request. Node.js's fetch does this when it collects a Response, but not
// for a body that a reader locks.
const droppedBodies = new FinalizationRegistry<
  ReadableStreamDefaultReader<Uint8Array>
>(reader => {
  reader
    .cancel('Response body stream has been garbage collected')
    .catch(() => undefined);
});

// Moves the next nonempty chunk of fetch's body into the stream. The end of
// fetch's body closes the stream in keepResponseWithBody.
async function pullChunk(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  controller: ReadableByteStreamController
): Promise<void> {
  for (;;) {
    const {done, value} = await reader.read();
    if (done) {
      return;
    }
    // A byte stream rejects an empty chunk and takes over a chunk's buffer, so
    // it gets a copy of each nonempty chunk, which leaves buffers that the body
    // shares intact. The copy is not made with slice(), which on a Node.js
    // Buffer shares the chunk's memory.
    if (value.byteLength > 0) {
      controller.enqueue(new Uint8Array(value));
      return;
    }
  }
}

// Returns a stream of the body's bytes that keeps the Response alive while the
// caller holds it. It reads fetch's body only when the caller reads, and it
// closes or fails as soon as fetch's body does, as fetch's body would. Only a
// weak reference leads from fetch's body to the stream, since fetch holds its
// body until the response ends, and a dropped stream must still be collected.
function keepResponseWithBody(
  response: Response,
  body: ReadableStream<Uint8Array>
): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  let controllerRef: WeakRef<ReadableByteStreamController> | undefined;
  let pulled: Promise<void> = Promise.resolve();
  let cancelled = false;
  let stream: ReadableStream<Uint8Array>;
  try {
    stream = new ReadableStream(
      {
        type: 'bytes',
        start(controller: ReadableByteStreamController): void {
          controllerRef = new WeakRef(controller);
        },
        pull(controller: ReadableByteStreamController): Promise<void> {
          pulled = pullChunk(reader, controller);
          return pulled;
        },
        async cancel(reason: unknown): Promise<void> {
          cancelled = true;
          await reader.cancel(reason);
        },
      },
      {highWaterMark: 0}
    );
  } catch {
    // Runtimes without byte streams, such as Safari before 26.4, reject the
    // constructor, so they get fetch's body as before.
    reader.releaseLock();
    return body;
  }
  reader.closed.then(
    async () => {
      // The read that takes the last chunk of fetch's body also ends it, so
      // the stream closes once that read's chunk is in it.
      await pulled.catch(() => undefined);
      const controller = controllerRef?.deref();
      if (controller !== undefined && !cancelled) {
        try {
          controller.close();
          controller.byobRequest?.respond(0);
        } catch {
          // close() fails the stream and throws when a pending BYOB read
          // holds part of an element, and that read gets the error.
        }
      }
    },
    (reason: unknown) => {
      controllerRef?.deref()?.error(reason);
    }
  );
  droppedBodies.register(stream, reader);
  responsesByBody.set(stream, response);
  return stream;
}

/**
 * Creates a new HttpClient that uses the Fetch API as its transport.
 */
export function newFetchHttpClient(): HttpClient {
  return {
    async send(request: HttpRequest): Promise<HttpResponse> {
      const init: RequestInit = {
        method: request.method,
        headers: request.headers,
      };
      if (request.body !== undefined) {
        init.body = request.body;
        // The Fetch spec requires duplex: 'half' for streaming request bodies.
        // See https://fetch.spec.whatwg.org/#dom-requestinit-duplex.
        if (request.body instanceof ReadableStream) {
          init.duplex = 'half';
        }
      }
      if (request.signal !== undefined) {
        init.signal = request.signal;
      }
      const response = await fetch(request.url, init);
      return {
        statusCode: response.status,
        headers: response.headers,
        body:
          response.body === null
            ? null
            : keepResponseWithBody(response, response.body),
      };
    },
  };
}
