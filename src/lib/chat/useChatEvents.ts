'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { parseChatEvent } from './parseChatEvent';
import type { ChatConnection, ChatEvent } from './types';

const INITIAL_BACKOFF_MS = 1000;
const MAX_BACKOFF_MS = 15_000;
// A finished session's stream may simply end; recheck slowly in case a follow-up starts elsewhere
const IDLE_RETRY_MS = 30_000;
// The proxy rotates SSE responses every couple of minutes; a drop after a long healthy connection
// resumes almost at once and without the reconnecting notice
const HEALTHY_CONNECTION_MS = 10_000;
const QUICK_RETRY_MS = 250;

interface ChatEventsState {
  events: ChatEvent[];
  connection: ChatConnection;
  reconnect: () => void;
}

function eventsUrl(sessionId: string, lastSeq: number | null): string {
  const base = `/api/chat/sessions/${encodeURIComponent(sessionId)}/events`;
  return lastSeq === null ? base : `${base}?after=${lastSeq}`;
}

// Streams a session's events over SSE and resumes from the last seq after any drop (the site restarts mid-run)
export function useChatEvents(sessionId: string | null, isLive: boolean): ChatEventsState {
  const [events, setEvents] = useState<ChatEvent[]>([]);
  const [connection, setConnection] = useState<ChatConnection>('connecting');
  const reconnectRef = useRef<() => void>(() => {});
  const isLiveRef = useRef(isLive);

  useEffect(() => {
    isLiveRef.current = isLive;
  }, [isLive]);

  useEffect(() => {
    if (!sessionId) return;
    const id = sessionId;
    let isCancelled = false;
    let source: EventSource | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let flushFrame: number | null = null;
    let backoff = INITIAL_BACKOFF_MS;
    let lastSeq: number | null = null;
    let pending: ChatEvent[] = [];

    // Batch a replayed history into one render instead of one per event
    function flush() {
      flushFrame = null;
      if (pending.length === 0) return;
      const batch = pending;
      pending = [];
      setEvents(prev => [...prev, ...batch]);
    }

    function handleMessage(e: MessageEvent<string>) {
      const parsed = parseChatEvent(e.data);
      if (!parsed) return;
      if (lastSeq !== null && parsed.seq <= lastSeq) return;
      lastSeq = parsed.seq;
      if (!parsed.event) return;
      pending.push(parsed.event);
      if (flushFrame === null) flushFrame = requestAnimationFrame(flush);
    }

    function clearRetry() {
      if (retryTimer) clearTimeout(retryTimer);
      retryTimer = null;
    }

    function connect() {
      if (isCancelled) return;
      clearRetry();
      const es = new EventSource(eventsUrl(id, lastSeq));
      source = es;
      let openedAt: number | null = null;

      es.onopen = () => {
        openedAt = Date.now();
        backoff = INITIAL_BACKOFF_MS;
        setConnection('open');
      };

      es.onmessage = handleMessage;

      // Always take over reconnection so the next attempt carries ?after=<lastSeq>
      es.onerror = () => {
        es.close();
        if (source === es) source = null;
        if (isCancelled) return;
        const wasHealthy = openedAt !== null && Date.now() - openedAt >= HEALTHY_CONNECTION_MS;
        if (wasHealthy) {
          retryTimer = setTimeout(connect, QUICK_RETRY_MS);
          return;
        }
        setConnection('reconnecting');
        const delay = isLiveRef.current ? backoff : IDLE_RETRY_MS;
        backoff = Math.min(backoff * 2, MAX_BACKOFF_MS);
        retryTimer = setTimeout(connect, delay);
      };
    }

    function reconnectNow() {
      if (isCancelled) return;
      if (source && source.readyState !== EventSource.CLOSED) return;
      backoff = INITIAL_BACKOFF_MS;
      connect();
    }

    function handleVisibility() {
      if (document.visibilityState !== 'visible') return;
      reconnectNow();
    }

    reconnectRef.current = reconnectNow;
    connect();
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('online', reconnectNow);

    return () => {
      isCancelled = true;
      reconnectRef.current = () => {};
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('online', reconnectNow);
      clearRetry();
      if (flushFrame !== null) cancelAnimationFrame(flushFrame);
      source?.close();
      source = null;
    };
  }, [sessionId]);

  const reconnect = useCallback(() => reconnectRef.current(), []);

  return { events, connection, reconnect };
}
