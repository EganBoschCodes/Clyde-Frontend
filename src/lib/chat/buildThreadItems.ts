import type { ChatEvent, ToolResultEvent, ToolUseEvent } from './types';

export type ThreadItem =
  | { kind: 'tool'; key: string; use: ToolUseEvent | null; result: ToolResultEvent | null }
  | { kind: 'event'; key: string; event: Exclude<ChatEvent, ToolUseEvent | ToolResultEvent> };

// Pairs each tool_result with the oldest unanswered tool_use (results carry no id, and arrive in call order)
export function buildThreadItems(events: readonly ChatEvent[]): ThreadItem[] {
  const items: ThreadItem[] = [];
  const openTools: number[] = [];

  for (const event of events) {
    const key = `e${event.seq}`;

    if (event.type === 'tool_use') {
      openTools.push(items.length);
      items.push({ kind: 'tool', key, use: event, result: null });
      continue;
    }

    if (event.type === 'tool_result') {
      const index = openTools.shift();
      const open = index === undefined ? undefined : items[index];
      if (index === undefined || open?.kind !== 'tool') {
        items.push({ kind: 'tool', key, use: null, result: event });
        continue;
      }
      items[index] = { ...open, result: event };
      continue;
    }

    items.push({ kind: 'event', key, event });
  }

  return items;
}
