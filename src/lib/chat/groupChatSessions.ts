import { parseChatTime } from './parseChatTime';
import type { ChatSession } from './types';

export interface ChatSessionGroup {
  label: string;
  sessions: ChatSession[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

// Upper bounds in days before today's midnight; anything older lands in the last bucket
const BUCKETS: readonly { label: string; maxDaysAgo: number }[] = [
  { label: 'Today', maxDaysAgo: 0 },
  { label: 'Yesterday', maxDaysAgo: 1 },
  { label: 'Previous 7 days', maxDaysAgo: 7 },
  { label: 'Previous 30 days', maxDaysAgo: 30 },
];
const OLDER = 'Older';

function bucketLabel(session: ChatSession, todayStart: number): string {
  const time = parseChatTime(session.updated_at).getTime();
  if (Number.isNaN(time)) return OLDER;
  const daysAgo = time >= todayStart ? 0 : Math.ceil((todayStart - time) / DAY_MS);
  return BUCKETS.find(bucket => daysAgo <= bucket.maxDaysAgo)?.label ?? OLDER;
}

// Groups an already newest-first list by recency, keeping order within each group
export function groupChatSessions(sessions: readonly ChatSession[], now: Date = new Date()): ChatSessionGroup[] {
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const groups: ChatSessionGroup[] = [];
  for (const session of sessions) {
    const label = bucketLabel(session, todayStart);
    const group = groups.find(candidate => candidate.label === label);
    if (group) {
      group.sessions.push(session);
      continue;
    }
    groups.push({ label, sessions: [session] });
  }
  return groups;
}
