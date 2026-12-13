import type { NextRequest } from 'next/server';

const DEFAULT_CHAT_URL = 'http://127.0.0.1:8766';
const BODYLESS_METHODS = new Set(['GET', 'HEAD']);
const HOP_BY_HOP_REQUEST_HEADERS = ['connection', 'host', 'content-length'];
// Node fetch decodes the body, so the upstream encoding and length no longer describe it
const STALE_RESPONSE_HEADERS = ['connection', 'content-encoding', 'content-length', 'transfer-encoding'];
const EVENT_STREAM_TYPE = 'text/event-stream';
const MAX_SSE_LIFETIME_MS = Number(process.env['CHAT_SSE_MAX_LIFETIME_MS']) || 120_000;

type Result<T, E = Error> = [T, null] | [null, E];

type RouteCtx = { params: Promise<{ path: string[] }> };

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function safeFetch(url: string, init: RequestInit): Promise<Result<Response>> {
  try {
    return [await fetch(url, init), null];
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
}

function buildUpstreamUrl(req: NextRequest, path: string[]): string {
  const base = process.env['CLYDE_CHAT_URL'] ?? DEFAULT_CHAT_URL;
  const search = new URL(req.url).search;
  return `${base}/chat/${path.map(encodeURIComponent).join('/')}${search}`;
}

function buildUpstreamHeaders(req: NextRequest): Headers {
  const headers = new Headers(req.headers);
  for (const name of HOP_BY_HOP_REQUEST_HEADERS) headers.delete(name);
  return headers;
}

// no-transform stops Next's gzip from buffering the SSE stream; X-Accel-Buffering does the same for proxies
function buildResponseHeaders(upstream: Headers): Headers {
  const headers = new Headers(upstream);
  for (const name of STALE_RESPONSE_HEADERS) headers.delete(name);
  headers.set('cache-control', 'no-cache, no-transform');
  headers.set('x-accel-buffering', 'no');
  return headers;
}

// Relaying (instead of passing res.body through) lets a cancelled response abort the upstream fetch.
// Under Bun, which runs `next start` here, a browser disconnect never reaches Next at all, so SSE
// responses also get a maximum lifetime; EventSource then resumes with ?after=<seq> and nothing is lost.
function relayBody(
  body: ReadableStream<Uint8Array>,
  upstream: AbortController,
  maxLifetimeMs: number | null,
): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let isFinished = false;

  const stop = (reason?: unknown) => {
    isFinished = true;
    if (timer) clearTimeout(timer);
    timer = null;
    upstream.abort(reason);
    reader.cancel(reason).catch(() => {});
  };

  return new ReadableStream<Uint8Array>({
    start(controller) {
      if (maxLifetimeMs === null) return;
      timer = setTimeout(() => {
        stop();
        controller.close();
      }, maxLifetimeMs);
    },
    async pull(controller) {
      const [chunk, readError] = await safeRead(reader);
      if (isFinished) return;
      if (readError) {
        stop(readError);
        controller.error(readError);
        return;
      }
      if (chunk.done) {
        stop();
        controller.close();
        return;
      }
      controller.enqueue(chunk.value);
    },
    cancel(reason) {
      stop(reason);
    },
  });
}

async function safeRead(
  reader: ReadableStreamDefaultReader<Uint8Array>,
): Promise<Result<ReadableStreamReadResult<Uint8Array>>> {
  try {
    return [await reader.read(), null];
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
}

function isEventStream(headers: Headers): boolean {
  return (headers.get('content-type') ?? '').includes(EVENT_STREAM_TYPE);
}

async function proxy(req: NextRequest, ctx: RouteCtx): Promise<Response> {
  const { path } = await ctx.params;
  const url = buildUpstreamUrl(req, path);
  const upstream = new AbortController();
  req.signal.addEventListener('abort', () => upstream.abort(), { once: true });

  const init: RequestInit = {
    method: req.method,
    headers: buildUpstreamHeaders(req),
    body: BODYLESS_METHODS.has(req.method) ? undefined : await req.arrayBuffer(),
    signal: upstream.signal,
    cache: 'no-store',
  };

  const [res, err] = await safeFetch(url, init);
  if (err) {
    return Response.json(
      { error: `chat runner unreachable: ${err.message}`, upstream: url },
      { status: 502, headers: { 'cache-control': 'no-cache' } },
    );
  }

  const maxLifetimeMs = isEventStream(res.headers) ? MAX_SSE_LIFETIME_MS : null;
  return new Response(res.body ? relayBody(res.body, upstream, maxLifetimeMs) : null, {
    status: res.status,
    statusText: res.statusText,
    headers: buildResponseHeaders(res.headers),
  });
}

export const GET = proxy;
export const POST = proxy;
