import type { Result } from '@/lib/clyde';

import type { ChatHealth } from './types';

function isChatHealth(value: unknown): value is ChatHealth {
  if (typeof value !== 'object' || value === null) return false;
  if (!('ok' in value) || typeof value.ok !== 'boolean') return false;
  if (!('logged_in' in value) || typeof value.logged_in !== 'boolean') return false;
  return 'busy' in value && typeof value.busy === 'boolean';
}

export async function fetchChatHealth(signal?: AbortSignal): Promise<Result<ChatHealth>> {
  let res: Response;
  try {
    res = await fetch('/api/chat/health', { cache: 'no-store', signal });
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
  if (!res.ok) return [null, new Error(`HTTP ${res.status}`)];

  const body: unknown = await res.json().catch(() => null);
  if (!isChatHealth(body)) return [null, new Error('Unexpected response from chat runner')];
  return [body, null];
}
