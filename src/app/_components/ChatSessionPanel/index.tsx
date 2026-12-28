'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { buildThreadItems } from '@/lib/chat/buildThreadItems';
import { cancelChatSession } from '@/lib/chat/cancelChatSession';
import { loginBanner } from '@/lib/chat/loginBanner';
import { sendChatMessage } from '@/lib/chat/sendChatMessage';
import { startChatSession } from '@/lib/chat/startChatSession';
import type { ChatEvent, ChatHealth, ChatSession } from '@/lib/chat/types';
import { useAutoScroll } from '@/lib/chat/useAutoScroll';
import { useChatEvents } from '@/lib/chat/useChatEvents';

import ChatComposer from '../ChatComposer';
import ChatLoginBanner from '../ChatLoginBanner';
import ChatStatusBadge from '../ChatStatusBadge';
import ChatThread from '../ChatThread';
import { ErrorText, FaintText } from '../shared/Section';
import * as S from './styles';

const ACTIVITY_TYPES: ReadonlySet<ChatEvent['type']> = new Set(['user_message', 'status', 'result', 'error']);
const INTRO =
  'Describe a change to this site. Claude edits the code on the Pi, commits, pushes, and restarts the servers. The site may go down for a minute or two while it rebuilds; this page reconnects on its own.';
const RECONNECTING = 'Reconnecting… (the site may be restarting)';

interface BlockedReasonInput {
  isRunning: boolean;
  isRunnerReachable: boolean | null;
  health: ChatHealth | null;
}

function blockedReason({ isRunning, isRunnerReachable, health }: BlockedReasonInput): string | null {
  if (isRunning) return 'Claude is working on this chat. Cancel to stop it.';
  if (isRunnerReachable === false) return 'The chat runner is offline. Sending works again once it is back.';
  if (!health) return 'Checking the chat runner…';
  if (!health.ok) return 'The chat runner reports a problem. Check it on the Pi.';
  // Not logged in is explained by the login banner above the composer
  if (!health.logged_in) return null;
  if (health.busy) return 'Another chat is running. Wait for it to finish, or open it to cancel.';
  return null;
}

interface ChatSessionPanelProps {
  sessionId: string | null;
  session: ChatSession | null;
  isSessionListLoaded: boolean;
  health: ChatHealth | null;
  isRunnerReachable: boolean | null;
  isPending: boolean;
  onStarted: (id: string) => void;
  onSent: (id: string) => void;
  onActivity: () => void;
}

export default function ChatSessionPanel({
  sessionId,
  session,
  isSessionListLoaded,
  health,
  isRunnerReachable,
  isPending,
  onStarted,
  onSent,
  onActivity,
}: ChatSessionPanelProps) {
  const isRunning = session?.status === 'running' || isPending;
  const { events, connection, reconnect } = useChatEvents(sessionId, isRunning);
  const items = useMemo(() => buildThreadItems(events), [events]);
  const { isAtBottom, scrollToBottom } = useAutoScroll(events.length);
  const [error, setError] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const seenCount = useRef(0);

  // Session status lives in the list; refresh it as soon as the stream says something changed
  useEffect(() => {
    const fresh = events.slice(seenCount.current);
    seenCount.current = events.length;
    if (fresh.some(event => ACTIVITY_TYPES.has(event.type))) onActivity();
  }, [events, onActivity]);

  const handleSend = async (text: string): Promise<boolean> => {
    setError(null);
    if (!sessionId) {
      const [id, startError] = await startChatSession(text);
      if (startError) {
        setError(startError.message);
        return false;
      }
      onStarted(id);
      return true;
    }

    const sendError = await sendChatMessage(sessionId, text);
    if (sendError) {
      setError(sendError.message);
      return false;
    }
    onSent(sessionId);
    reconnect();
    return true;
  };

  const handleCancel = async () => {
    if (!sessionId) return;
    setError(null);
    setIsCancelling(true);
    const cancelError = await cancelChatSession(sessionId);
    setIsCancelling(false);
    if (cancelError) setError(`Failed to cancel: ${cancelError.message}`);
    onActivity();
  };

  const isReconnecting = connection === 'reconnecting' && isRunning;
  const banner = loginBanner(health);
  const isMissing = sessionId !== null && isSessionListLoaded && !session && !isPending && events.length === 0;

  const renderBody = () => {
    if (!sessionId) return <S.Intro>{INTRO}</S.Intro>;
    if (isMissing && connection !== 'open') return <FaintText>This chat could not be found.</FaintText>;
    if (items.length === 0) return <FaintText>{connection === 'open' ? 'No messages yet.' : 'Loading chat…'}</FaintText>;
    return <ChatThread items={items} isRunning={isRunning} />;
  };

  return (
    <S.Panel>
      {session ? (
        <S.Header>
          <S.Title>{session.title || 'Untitled chat'}</S.Title>
          <ChatStatusBadge status={session.status} />
        </S.Header>
      ) : null}
      {renderBody()}
      <S.Dock>
        {!isAtBottom && items.length > 0 ? (
          <S.JumpButton type="button" onClick={scrollToBottom}>
            Jump to latest
          </S.JumpButton>
        ) : null}
        {isReconnecting ? <S.Notice role="status">{RECONNECTING}</S.Notice> : null}
        {error ? <ErrorText role="alert">{error}</ErrorText> : null}
        {banner ? <ChatLoginBanner banner={banner} /> : null}
        <ChatComposer
          placeholder={sessionId ? 'Reply…' : 'Describe a change to the site…'}
          blockedReason={blockedReason({ isRunning, isRunnerReachable, health })}
          isBlocked={health?.logged_in === false}
          isRunning={isRunning && sessionId !== null}
          onSend={handleSend}
          onCancel={handleCancel}
          isCancelling={isCancelling}
        />
      </S.Dock>
    </S.Panel>
  );
}
