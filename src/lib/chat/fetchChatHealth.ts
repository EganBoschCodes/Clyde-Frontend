import type { Result } from '@/lib/clyde';

import { parseChatHealth } from './parseChatHealth';
import type { ChatHealth } from './types';

export async function fetchChatHealth(signal?: AbortSignal): Promise<Result<ChatHealth>> {
  let res: Response;
  try {
    res = await fetch('/api/chat/health', { cache: 'no-store', signal });
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
  if (!res.ok) return [null, new Error(`HTTP ${res.status}`)];

  const body: unknown = await res.json().catch(() => null);
  const health = parseChatHealth(body);
  if (!health) return [null, new Error('Unexpected response from chat runner')];
  return [health, null];
}
