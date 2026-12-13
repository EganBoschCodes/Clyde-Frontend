// Below this a numeric timestamp is in seconds (Python time.time()), above it milliseconds
const SECONDS_CUTOFF = 1e12;
const NUMERIC = /^\d+(\.\d+)?$/;

function toDate(value: string | number): Date {
  if (typeof value === 'number') return new Date(value < SECONDS_CUTOFF ? value * 1000 : value);
  if (NUMERIC.test(value)) return toDate(Number(value));
  return new Date(value);
}

export function formatChatTime(value: string | number, now: Date = new Date()): string {
  const date = toDate(value);
  if (Number.isNaN(date.getTime())) return '';

  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (date.toDateString() === now.toDateString()) return time;
  return `${date.toLocaleDateString([], { month: 'short', day: 'numeric' })}, ${time}`;
}
