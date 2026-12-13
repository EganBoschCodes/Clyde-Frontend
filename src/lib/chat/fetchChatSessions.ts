import type { Result } from '@/lib/clyde';

import type { ChatSession, ChatSessionStatus } from './types';

const STATUSES: ReadonlySet<string> = new Set<ChatSessionStatus>(['running', 'done', 'error', 'cancelled', 'interrupted']);

function isTimestamp(value: unknown): value is string | number {
  return typeof value === 'string' || typeof value === 'number';
}

function isChatSession(value: unknown): value is ChatSession {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || typeof value.id !== 'string') return false;
  if (!('title' in value) || typeof value.title !== 'string') return false;
  if (!('status' in value) || typeof value.status !== 'string' || !STATUSES.has(value.status)) return false;
  if (!('created_at' in value) || !isTimestamp(value.created_at)) return false;
  return 'updated_at' in value && isTimestamp(value.updated_at);
}

export async function fetchChatSessions(signal?: AbortSignal): Promise<Result<ChatSession[]>> {
  let res: Response;
  try {
    res = await fetch('/api/chat/sessions', { cache: 'no-store', signal });
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
  if (!res.ok) return [null, new Error(`HTTP ${res.status}`)];

  const body: unknown = await res.json().catch(() => null);
  if (!Array.isArray(body)) return [null, new Error('Unexpected response from chat runner')];
  return [body.filter(isChatSession), null];
}
