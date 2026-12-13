import { formatRelativeTime } from './formatRelativeTime';
import type { ChatHealth } from './types';

export type LoginBannerTone = 'warning' | 'danger';

export interface LoginBanner {
  tone: LoginBannerTone;
  message: string;
}

const NOT_LOGGED_IN = 'Claude is not signed in on the Pi.';

function withPeriod(text: string): string {
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function expiryMessage(expiresAt: string, now: Date): string | null {
  const date = new Date(expiresAt);
  const relative = formatRelativeTime(expiresAt, now);
  if (!relative || Number.isNaN(date.getTime())) return null;

  const day = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  const verb = date.getTime() > now.getTime() ? 'expires' : 'expired';
  return `Claude login on the Pi ${verb} ${relative} (${day}).`;
}

// What the Chat tab should say about the Pi's Claude login; null when all is well
export function loginBanner(health: ChatHealth | null, now: Date = new Date()): LoginBanner | null {
  if (!health) return null;
  if (!health.logged_in) return { tone: 'danger', message: withPeriod(health.reason ?? NOT_LOGGED_IN) };
  if (!health.warning) return null;

  const fromDate = health.login_expires_at ? expiryMessage(health.login_expires_at, now) : null;
  return { tone: 'warning', message: fromDate ?? withPeriod(health.warning) };
}
