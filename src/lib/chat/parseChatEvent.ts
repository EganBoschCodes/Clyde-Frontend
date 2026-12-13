import type { ChatEvent } from './types';

type Raw = Record<string, unknown>;

function asString(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  return String(value);
}

function asNumberOrNull(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function asTs(value: unknown): string | number | null {
  if (typeof value === 'string' || typeof value === 'number') return value;
  return null;
}

function toEvent(raw: Raw, seq: number): ChatEvent | null {
  const base = { seq, ts: asTs(raw['ts']) };
  switch (raw['type']) {
    case 'user_message':
      return { ...base, type: 'user_message', text: asString(raw['text']) };
    case 'auth':
      return { ...base, type: 'auth', api_key_source: asString(raw['api_key_source']), ok: raw['ok'] === true };
    case 'assistant_text':
      return { ...base, type: 'assistant_text', text: asString(raw['text']) };
    case 'tool_use':
      return { ...base, type: 'tool_use', tool: asString(raw['tool']), summary: asString(raw['summary']) };
    case 'tool_result':
      return { ...base, type: 'tool_result', ok: raw['ok'] !== false, summary: asString(raw['summary']) };
    case 'status':
      return { ...base, type: 'status', state: asString(raw['state']) };
    case 'result':
      return {
        ...base,
        type: 'result',
        is_error: raw['is_error'] === true,
        duration_ms: asNumberOrNull(raw['duration_ms']),
        num_turns: asNumberOrNull(raw['num_turns']),
      };
    case 'error':
      return { ...base, type: 'error', message: asString(raw['message']) };
    default:
      return null;
  }
}

// Returns the seq even for unknown event types so the cursor still advances past them
export function parseChatEvent(data: string): { seq: number; event: ChatEvent | null } | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(data);
  } catch {
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null) return null;

  const raw = parsed as Raw;
  const seq = raw['seq'];
  if (typeof seq !== 'number' || !Number.isFinite(seq)) return null;

  return { seq, event: toEvent(raw, seq) };
}
