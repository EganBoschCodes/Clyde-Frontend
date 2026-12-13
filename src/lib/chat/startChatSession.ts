import type { Result } from '@/lib/clyde';

import { postChat } from './postChat';

function hasSessionId(body: unknown): body is { id: string } {
  return typeof body === 'object' && body !== null && 'id' in body && typeof body.id === 'string';
}

export async function startChatSession(message: string): Promise<Result<string>> {
  const [body, error] = await postChat('sessions', { message });
  if (error) return [null, error];
  if (!hasSessionId(body)) return [null, new Error('Chat runner did not return a session id')];
  return [body.id, null];
}
