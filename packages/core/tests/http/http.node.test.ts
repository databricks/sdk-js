import {createServer} from 'node:http';
import type {RequestListener, ServerResponse} from 'node:http';

import {describe, expect, it, vi} from 'vitest';

import {newFetchHttpClient} from '../../src/http';

// Starts an HTTP server on a free local port and returns its URL.
async function startServer(
  listener: RequestListener
): Promise<{url: string; close: () => void}> {
  const server = createServer(listener);
  await new Promise<void>(resolve => {
    server.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  if (address === null || typeof address === 'string') {
    throw new Error('expected the server to listen on a TCP port');
  }
  return {
    url: `http://127.0.0.1:${String(address.port)}/`,
    close: (): void => {
      server.closeAllConnections();
      server.close();
    },
  };
}

// Runs a full garbage collection and waits for the finalization callbacks it
// queues. It yields to a timer first, since a collection in the job that
// resolved the fetch does not free the Response. The canary is collected by a
// second collection, so its callback runs after those the first one queued.
async function collectGarbage(): Promise<void> {
  const gc = globalThis.gc;
  if (gc === undefined) {
    expect.fail('global.gc is unavailable; run Node.js with --expose-gc');
  }
  await new Promise(resolve => setTimeout(resolve, 0));
  gc();
  const registry = new FinalizationRegistry<() => void>(done => {
    done();
  });
  const collected = new Promise<void>(resolve => {
    registry.register({}, resolve);
  });
  gc();
  await collected;
  await new Promise(resolve => setTimeout(resolve, 0));
}

// Reads the body with a reader, as a caller would. new Response(body) would
// throw on a cancelled body instead of showing that it reads as empty.
async function readText(body: ReadableStream<Uint8Array>): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  for (let r = await reader.read(); !r.done; r = await reader.read()) {
    text += decoder.decode(r.value, {stream: true});
  }
  return text + decoder.decode();
}

// Starts a server that sends the headers and part of a body, then keeps the
// request open until the client aborts it or fail() drops the connection.
async function startOpenEndedServer(): Promise<{
  url: string;
  closed: Promise<undefined>;
  fail: () => void;
  close: () => void;
}> {
  const {promise: closed, resolve} = Promise.withResolvers<undefined>();
  let response: ServerResponse | undefined;
  const server = await startServer((_req, res) => {
    response = res;
    res.on('close', () => {
      resolve(undefined);
    });
    res.writeHead(200, {'Content-Type': 'application/octet-stream'});
    res.write('the first part of a download');
  });
  return {
    ...server,
    closed,
    fail: (): void => {
      response?.destroy();
    },
  };
}

// Reports whether closed settles within two seconds, and rethrows its
// rejection.
async function closedState(
  closed: Promise<unknown>
): Promise<'closed' | 'open'> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const open = new Promise<'open'>(resolve => {
    timer = setTimeout(() => {
      resolve('open');
    }, 2000);
  });
  try {
    return await Promise.race([closed.then((): 'closed' => 'closed'), open]);
  } finally {
    clearTimeout(timer);
  }
}

// Sends a request and drops the response without reading its body.
async function sendAndDrop(url: string): Promise<void> {
  await newFetchHttpClient().send({url, method: 'GET', headers: new Headers()});
}

// Sends a GET request and returns the body of its 200 response.
async function receiveBody(url: string): Promise<ReadableStream<Uint8Array>> {
  const {statusCode, body} = await newFetchHttpClient().send({
    url,
    method: 'GET',
    headers: new Headers(),
  });
  expect(statusCode).toBe(200);
  if (body === null) {
    expect.fail('expected a response body');
  }
  return body;
}

// Expects the reader's stream to have failed promptly with the error that
// fetch gives a dropped connection.
async function expectTerminated(
  reader: ReadableStreamBYOBReader
): Promise<void> {
  await expect(closedState(reader.closed)).rejects.toThrow('terminated');
  await expect(reader.read(new Uint8Array(2))).rejects.toThrow('terminated');
}

// Builds a stream whose chunks are Buffers that share one ArrayBuffer, as a
// fetch that yields Buffers would return.
function streamOfSharedBuffers(text: string): ReadableStream<Uint8Array> {
  const data = Buffer.from(new TextEncoder().encode(text).buffer);
  const middle = Math.floor(data.length / 2);
  return new ReadableStream<Uint8Array>({
    start(controller): void {
      controller.enqueue(data.subarray(0, middle));
      controller.enqueue(data.subarray(middle));
      controller.close();
    },
  });
}

describe('newFetchHttpClient in Node.js', () => {
  it('reads a body whose Buffer chunks share one buffer', async () => {
    const contents = 'shared buffer chunks';
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(streamOfSharedBuffers(contents)));
    vi.stubGlobal('fetch', mockFetch);

    try {
      const body = await receiveBody('https://example.com/api');

      expect(await readText(body)).toBe(contents);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('keeps an unread body readable after the fetch Response is collected', async () => {
    const contents = 'the whole download';
    const server = await startServer((_req, res) => {
      res.writeHead(200, {'Content-Type': 'application/octet-stream'});
      res.end(contents);
    });

    try {
      const body = await receiveBody(server.url);

      await collectGarbage();

      expect(await readText(body)).toBe(contents);
    } finally {
      server.close();
    }
  });

  it('aborts the request when the body is cancelled', async () => {
    const server = await startOpenEndedServer();

    try {
      const body = await receiveBody(server.url);

      await body.cancel();

      expect(await closedState(server.closed)).toBe('closed');
    } finally {
      server.close();
    }
  });

  it('aborts the request when the caller drops the unread body', async () => {
    const server = await startOpenEndedServer();

    try {
      await sendAndDrop(server.url);

      await collectGarbage();

      expect(await closedState(server.closed)).toBe('closed');
    } finally {
      server.close();
    }
  });

  it('fails the body as soon as the download fails between reads', async () => {
    const server = await startOpenEndedServer();

    try {
      const body = await receiveBody(server.url);
      // A read smaller than the chunk fetch got leaves the rest of the
      // chunk unread.
      const reader = body.getReader({mode: 'byob'});
      const {value} = await reader.read(new Uint8Array(2));
      expect(new TextDecoder().decode(value)).toBe('th');

      server.fail();

      await expectTerminated(reader);
    } finally {
      server.close();
    }
  });

  it('fails the body as soon as the download fails before the first read', async () => {
    const server = await startOpenEndedServer();

    try {
      const body = await receiveBody(server.url);
      const reader = body.getReader({mode: 'byob'});

      server.fail();

      await expectTerminated(reader);
    } finally {
      server.close();
    }
  });

  it('closes the body as soon as the fetch body closes', async () => {
    // A body in memory closes once its last byte is read, with no further
    // read.
    const contents = 'the whole download';
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(contents));
    vi.stubGlobal('fetch', mockFetch);

    try {
      const body = await receiveBody('https://example.com/api');
      const reader = body.getReader();
      const {done, value} = await reader.read();
      expect(done).toBe(false);
      expect(new TextDecoder().decode(value)).toBe(contents);

      expect(await closedState(reader.closed)).toBe('closed');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('fails a BYOB read that the body ends inside an element, and nothing else', async () => {
    const unhandled: unknown[] = [];
    const onUnhandled = (reason: unknown): void => {
      unhandled.push(reason);
    };
    process.on('unhandledRejection', onUnhandled);
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(new Uint8Array([1])));
    vi.stubGlobal('fetch', mockFetch);

    try {
      const body = await receiveBody('https://example.com/api');
      const reader = body.getReader({mode: 'byob'});
      // One byte cannot fill a two-byte element.
      await expect(reader.read(new Uint16Array(1))).rejects.toThrow(TypeError);
      await new Promise(resolve => setTimeout(resolve, 0));

      expect(unhandled).toStrictEqual([]);
    } finally {
      process.off('unhandledRejection', onUnhandled);
      vi.unstubAllGlobals();
    }
  });
});
