import { postChat } from './postChat';

export async function sendChatMessage(sessionId: string, message: string): Promise<Error | null> {
  const [, error] = await postChat(`sessions/${encodeURIComponent(sessionId)}/messages`, { message });
  return error;
}
