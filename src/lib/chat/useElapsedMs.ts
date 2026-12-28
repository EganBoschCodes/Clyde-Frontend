'use client';

import { useEffect, useState } from 'react';

const TICK_MS = 1000;

// Milliseconds since startedAt, re-rendering once a second; null when the start time is unknown
export function useElapsedMs(startedAt: string | number | null): number | null {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(timer);
  }, []);

  if (startedAt === null) return null;
  const start = new Date(startedAt).getTime();
  if (Number.isNaN(start)) return null;
  return Math.max(0, now - start);
}
