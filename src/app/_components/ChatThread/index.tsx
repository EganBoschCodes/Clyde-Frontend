import type { ThreadItem } from '@/lib/chat/buildThreadItems';
import { formatDuration } from '@/lib/chat/formatDuration';
import type { AuthEvent, ResultEvent } from '@/lib/chat/types';

import ChatMarkdown from '../ChatMarkdown';
import ChatToolRow from '../ChatToolRow';
import * as S from './styles';

const SUBSCRIPTION_SOURCE = 'none';

type EventItem = Extract<ThreadItem, { kind: 'event' }>;

function humanize(value: string): string {
  const spaced = value.replace(/_/g, ' ').trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function resultText(event: ResultEvent): string {
  const parts = [event.is_error ? 'Finished with an error' : 'Finished'];
  if (event.duration_ms !== null) parts[0] = `${parts[0]} in ${formatDuration(event.duration_ms)}`;
  if (event.num_turns !== null) parts.push(`${event.num_turns} turn${event.num_turns === 1 ? '' : 's'}`);
  return parts.join(' · ');
}

function authText(event: AuthEvent): string {
  if (event.ok) return 'Billing: subscription ✓';
  const source = event.api_key_source && event.api_key_source !== SUBSCRIPTION_SOURCE ? event.api_key_source : 'unknown';
  return `Billing warning: using ${source}, not the subscription`;
}

function renderEvent({ key, event }: EventItem) {
  switch (event.type) {
    case 'user_message':
      return (
        <S.UserRow key={key}>
          <S.UserBubble>{event.text}</S.UserBubble>
        </S.UserRow>
      );
    case 'assistant_text':
      return <ChatMarkdown key={key} text={event.text} />;
    case 'auth':
      return (
        <S.AuthBadge key={key} $isOk={event.ok} role={event.ok ? undefined : 'alert'}>
          {authText(event)}
        </S.AuthBadge>
      );
    case 'status':
      return <S.SystemLine key={key}>{humanize(event.state)}</S.SystemLine>;
    case 'result':
      return (
        <S.SystemLine key={key} $tone={event.is_error ? 'danger' : 'muted'}>
          {resultText(event)}
        </S.SystemLine>
      );
    case 'error':
      return (
        <S.SystemLine key={key} $tone="danger" role="alert">
          Error: {event.message}
        </S.SystemLine>
      );
    default: {
      const _exhaustive: never = event;
      throw new Error(`Unhandled chat event: ${String(_exhaustive)}`);
    }
  }
}

function renderItem(item: ThreadItem) {
  if (item.kind === 'tool') return <ChatToolRow key={item.key} use={item.use} result={item.result} />;
  return renderEvent(item);
}

interface ChatThreadProps {
  items: readonly ThreadItem[];
}

export default function ChatThread({ items }: ChatThreadProps) {
  return (
    <S.Thread role="log" aria-live="polite" aria-relevant="additions">
      {items.map(renderItem)}
    </S.Thread>
  );
}
