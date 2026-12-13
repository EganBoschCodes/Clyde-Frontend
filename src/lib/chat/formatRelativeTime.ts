const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

// "in 3 days", "tomorrow", "in 5 hours", "2 hours ago"; null for an unparseable date
export function formatRelativeTime(value: string, now: Date = new Date()): string | null {
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return null;

  const diff = time - now.getTime();
  const abs = Math.abs(diff);
  if (abs >= DAY_MS) return formatter.format(Math.round(diff / DAY_MS), 'day');
  if (abs >= HOUR_MS) return formatter.format(Math.round(diff / HOUR_MS), 'hour');
  return formatter.format(Math.round(diff / MINUTE_MS), 'minute');
}
