import { postChat } from './postChat';

export async function cancelChatSession(sessionId: string): Promise<Error | null> {
  const [, error] = await postChat(`sessions/${encodeURIComponent(sessionId)}/cancel`, {});
  return error;
}
