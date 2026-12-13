import type { Result } from '@/lib/clyde';

const CONFLICT_STATUS = 409;
const UNAVAILABLE_STATUS = 503;
const BAD_GATEWAY_STATUS = 502;

const CONFLICT_MESSAGE = 'Another chat is already running. Wait for it to finish or cancel it first.';
const NOT_LOGGED_IN_MESSAGE = 'Claude is not logged in on the Pi. Run claude on the Pi and sign in with /login, then try again.';
const UNREACHABLE_MESSAGE = 'The chat runner is not reachable. It may be restarting; try again in a moment.';

function errorDetail(body: unknown): string | null {
  if (typeof body !== 'object' || body === null || !('error' in body)) return null;
  return typeof body.error === 'string' && body.error ? body.error : null;
}

function messageForStatus(status: number, detail: string | null): string {
  if (status === CONFLICT_STATUS) return detail ? `${CONFLICT_MESSAGE} (${detail})` : CONFLICT_MESSAGE;
  if (status === UNAVAILABLE_STATUS) return NOT_LOGGED_IN_MESSAGE;
  if (status === BAD_GATEWAY_STATUS) return UNREACHABLE_MESSAGE;
  return detail ?? `Request failed with HTTP ${status}`;
}

// POSTs to the chat runner through the proxy and maps its status codes to user-facing messages
export async function postChat(path: string, payload: unknown): Promise<Result<unknown>> {
  let res: Response;
  try {
    res = await fetch(`/api/chat/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload ?? {}),
    });
  } catch {
    return [null, new Error(UNREACHABLE_MESSAGE)];
  }

  const body: unknown = await res.json().catch(() => null);
  if (!res.ok) return [null, new Error(messageForStatus(res.status, errorDetail(body)))];
  return [body, null];
}
