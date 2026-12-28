import type { ThreadItem } from '@/lib/chat/buildThreadItems';
import { describeTool } from '@/lib/chat/describeTool';
import { formatDuration } from '@/lib/chat/formatDuration';
import { parseAttachmentMessage } from '@/lib/chat/parseAttachmentMessage';
import type { AuthEvent, ResultEvent } from '@/lib/chat/types';

import ChatMarkdown from '../ChatMarkdown';
import ChatMessageImages from '../ChatMessageImages';
import ChatToolGroup from '../ChatToolGroup';
import ChatWorking from '../ChatWorking';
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
    case 'user_message': {
      const { text, images } = parseAttachmentMessage(event.text);
      return (
        <S.UserRow key={key}>
          <ChatMessageImages names={images} />
          {text ? <S.UserBubble>{text}</S.UserBubble> : null}
        </S.UserRow>
      );
    }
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

// When the latest request was sent, so the working indicator can count up from it
function lastRequestTs(items: readonly ThreadItem[]): string | number | null {
  const request = items.findLast(item => item.kind === 'event' && item.event.type === 'user_message');
  return request?.kind === 'event' ? request.event.ts : null;
}

// "Ran git status" for the step still waiting on its result, if the thread ends in one
function currentActivity(items: readonly ThreadItem[]): string | null {
  const last = items.at(-1);
  if (last?.kind !== 'tools') return null;
  const step = last.steps.findLast(candidate => candidate.use && !candidate.result);
  if (!step?.use) return null;
  const { verb, target } = describeTool(step.use.tool, step.use.summary);
  return target ? `${verb} ${target}` : verb;
}

function isFinished(items: readonly ThreadItem[]): boolean {
  const last = items.at(-1);
  return last?.kind === 'event' && (last.event.type === 'result' || last.event.type === 'error');
}

interface ChatThreadProps {
  items: readonly ThreadItem[];
  isRunning: boolean;
}

export default function ChatThread({ items, isRunning }: ChatThreadProps) {
  const isWorking = isRunning && !isFinished(items);

  const renderItem = (item: ThreadItem, index: number) => {
    if (item.kind === 'event') return renderEvent(item);
    const isLive = isRunning && index === items.length - 1;
    return <ChatToolGroup key={item.key} steps={item.steps} isLive={isLive} />;
  };

  return (
    <S.Thread role="log" aria-live="polite" aria-relevant="additions">
      {items.map(renderItem)}
      {isWorking ? <ChatWorking startedAt={lastRequestTs(items)} activity={currentActivity(items)} /> : null}
    </S.Thread>
  );
}
