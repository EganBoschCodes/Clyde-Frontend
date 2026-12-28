import { parseChatTime } from './parseChatTime';

export function formatChatTime(value: string | number, now: Date = new Date()): string {
  const date = parseChatTime(value);
  if (Number.isNaN(date.getTime())) return '';

  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (date.toDateString() === now.toDateString()) return time;
  return `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${time}`;
}
