// Below this a numeric timestamp is in seconds (Python time.time()), above it milliseconds
const SECONDS_CUTOFF = 1e12;
const NUMERIC = /^\d+(\.\d+)?$/;

export function parseChatTime(value: string | number): Date {
  if (typeof value === 'number') return new Date(value < SECONDS_CUTOFF ? value * 1000 : value);
  if (NUMERIC.test(value)) return parseChatTime(Number(value));
  return new Date(value);
}
