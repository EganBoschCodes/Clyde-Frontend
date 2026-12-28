import type { ChatEvent, ToolResultEvent, ToolUseEvent } from './types';

export interface ToolStep {
  key: string;
  use: ToolUseEvent | null;
  result: ToolResultEvent | null;
}

export type ThreadItem =
  | { kind: 'tools'; key: string; steps: ToolStep[] }
  | { kind: 'event'; key: string; event: Exclude<ChatEvent, ToolUseEvent | ToolResultEvent> };

type ToolsItem = Extract<ThreadItem, { kind: 'tools' }>;

// Folds back-to-back tool calls into one group, and pairs each tool_result with the oldest
// unanswered tool_use (results carry no id, and arrive in call order)
export function buildThreadItems(events: readonly ChatEvent[]): ThreadItem[] {
  const items: ThreadItem[] = [];
  const openSteps: ToolStep[] = [];

  function currentGroup(key: string): ToolsItem {
    const last = items.at(-1);
    if (last?.kind === 'tools') return last;
    const group: ToolsItem = { kind: 'tools', key, steps: [] };
    items.push(group);
    return group;
  }

  for (const event of events) {
    const key = `e${event.seq}`;

    if (event.type === 'tool_use') {
      const step: ToolStep = { key, use: event, result: null };
      openSteps.push(step);
      currentGroup(key).steps.push(step);
      continue;
    }

    if (event.type === 'tool_result') {
      const open = openSteps.shift();
      if (open) {
        open.result = event;
        continue;
      }
      currentGroup(key).steps.push({ key, use: null, result: event });
      continue;
    }

    items.push({ kind: 'event', key, event });
  }

  return items;
}
