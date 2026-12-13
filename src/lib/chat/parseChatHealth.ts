import type { ChatHealth } from './types';

function optionalText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  return text.length > 0 ? text : undefined;
}

// The runner sends reason, warning and login_expires_at as null when unset; older runners omit them
export function parseChatHealth(value: unknown): ChatHealth | null {
  if (typeof value !== 'object' || value === null) return null;
  if (!('ok' in value) || typeof value.ok !== 'boolean') return null;
  if (!('logged_in' in value) || typeof value.logged_in !== 'boolean') return null;
  if (!('busy' in value) || typeof value.busy !== 'boolean') return null;

  const health: ChatHealth = { ok: value.ok, logged_in: value.logged_in, busy: value.busy };
  const reason = 'reason' in value ? optionalText(value.reason) : undefined;
  const warning = 'warning' in value ? optionalText(value.warning) : undefined;
  const expiresAt = 'login_expires_at' in value ? optionalText(value.login_expires_at) : undefined;
  if (reason) health.reason = reason;
  if (warning) health.warning = warning;
  if (expiresAt) health.login_expires_at = expiresAt;
  return health;
}
