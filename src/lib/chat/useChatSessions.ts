'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { fetchChatHealth } from './fetchChatHealth';
import { fetchChatSessions } from './fetchChatSessions';
import type { ChatHealth, ChatSession } from './types';

const FAST_POLL_MS = 4000;
const SLOW_POLL_MS = 20_000;

interface ChatSessionsState {
  sessions: ChatSession[] | null;
  health: ChatHealth | null;
  isRunnerReachable: boolean | null;
  refresh: () => Promise<boolean>;
}

// Polls the session list and runner health; fast while anything runs, slow otherwise
export function useChatSessions(isFastPolling: boolean): ChatSessionsState {
  const [sessions, setSessions] = useState<ChatSession[] | null>(null);
  const [health, setHealth] = useState<ChatHealth | null>(null);
  const [isRunnerReachable, setIsRunnerReachable] = useState<boolean | null>(null);
  const refreshRef = useRef<() => Promise<boolean>>(async () => false);
  const isFastRef = useRef(isFastPolling);

  useEffect(() => {
    isFastRef.current = isFastPolling;
  }, [isFastPolling]);

  useEffect(() => {
    let isCancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let controller: AbortController | null = null;

    async function load(): Promise<boolean> {
      if (timer) clearTimeout(timer);
      timer = null;
      controller?.abort();
      const current = new AbortController();
      controller = current;

      const [[list], [nextHealth, healthErr]] = await Promise.all([
        fetchChatSessions(current.signal),
        fetchChatHealth(current.signal),
      ]);
      if (isCancelled || current.signal.aborted) return false;

      // Keep the last known list and health while the runner or the site is restarting
      if (list) setSessions(list);
      if (nextHealth) setHealth(nextHealth);
      setIsRunnerReachable(!healthErr);

      const isAnyRunning = list?.some(session => session.status === 'running') ?? false;
      const delay = isFastRef.current || isAnyRunning || healthErr ? FAST_POLL_MS : SLOW_POLL_MS;
      timer = setTimeout(() => void load(), delay);
      return list !== null;
    }

    function handleVisibility() {
      if (document.visibilityState !== 'visible') return;
      void load();
    }

    refreshRef.current = load;
    void load();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      isCancelled = true;
      refreshRef.current = async () => false;
      document.removeEventListener('visibilitychange', handleVisibility);
      if (timer) clearTimeout(timer);
      controller?.abort();
    };
  }, []);

  const refresh = useCallback(() => refreshRef.current(), []);

  return { sessions, health, isRunnerReachable, refresh };
}
