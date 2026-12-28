'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { buildThreadItems } from '@/lib/chat/buildThreadItems';
import { cancelChatSession } from '@/lib/chat/cancelChatSession';
import { cleanChatTitle } from '@/lib/chat/cleanChatTitle';
import { formatAttachmentMessage } from '@/lib/chat/formatAttachmentMessage';
import { loginBanner } from '@/lib/chat/loginBanner';
import { sendChatMessage } from '@/lib/chat/sendChatMessage';
import { startChatSession } from '@/lib/chat/startChatSession';
import type { ChatEvent, ChatHealth, ChatSession } from '@/lib/chat/types';
import { useAutoScroll } from '@/lib/chat/useAutoScroll';
import { useChatEvents } from '@/lib/chat/useChatEvents';

import ChatComposer from '../ChatComposer';
import ChatLoginBanner from '../ChatLoginBanner';
import ChatQueuedMessage from '../ChatQueuedMessage';
import ChatStatusBadge from '../ChatStatusBadge';
import ChatThread from '../ChatThread';
import ChatWelcome from '../ChatWelcome';
import { ErrorText, FaintText } from '../shared/Section';
import * as S from './styles';

const ACTIVITY_TYPES: ReadonlySet<ChatEvent['type']> = new Set(['user_message', 'status', 'result', 'error']);
const RECONNECTING = 'Reconnecting… (the site may be restarting)';

interface QueuedMessage {
  text: string;
  imagePaths: readonly string[];
}

interface BlockedReasonInput {
  isRunning: boolean;
  hasQueued: boolean;
  isRunnerReachable: boolean | null;
  health: ChatHealth | null;
}

function blockedReason({ isRunning, hasQueued, isRunnerReachable, health }: BlockedReasonInput): string | null {
  // While this chat runs a message queues instead of failing, but only one at a time
  if (isRunning) return hasQueued ? 'A follow-up is already queued. Remove it to queue a different one.' : null;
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
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [queued, setQueued] = useState<QueuedMessage | null>(null);
  const [isSendingQueued, setIsSendingQueued] = useState(false);
  const seenCount = useRef(0);

  // Session status lives in the list; refresh it as soon as the stream says something changed
  useEffect(() => {
    const fresh = events.slice(seenCount.current);
    seenCount.current = events.length;
    if (fresh.some(event => ACTIVITY_TYPES.has(event.type))) onActivity();
  }, [events, onActivity]);

  const deliver = async (message: string): Promise<boolean> => {
    setError(null);
    if (!sessionId) {
      const [id, startError] = await startChatSession(message);
      if (startError) {
        setError(startError.message);
        return false;
      }
      onStarted(id);
      return true;
    }

    const sendError = await sendChatMessage(sessionId, message);
    if (sendError) {
      setError(sendError.message);
      return false;
    }
    onSent(sessionId);
    reconnect();
    return true;
  };

  const handleSend = async (text: string, imagePaths: readonly string[]): Promise<boolean> => {
    // The runner takes one run at a time, so a message sent mid-run waits here instead of failing
    if (sessionId && isRunning) {
      setQueued({ text, imagePaths });
      return true;
    }
    return deliver(formatAttachmentMessage(text, imagePaths));
  };

  const sendQueued = async (message: QueuedMessage) => {
    setIsSendingQueued(true);
    const isSent = await deliver(formatAttachmentMessage(message.text, message.imagePaths));
    setIsSendingQueued(false);
    if (isSent) setQueued(null);
  };

  // Send the queued follow-up once the run finishes cleanly; after a stop or an error it waits for "Send now"
  const autoSendRef = useRef(false);
  const isFinishedCleanly = !isRunning && session?.status === 'done';
  useEffect(() => {
    if (!queued || !isFinishedCleanly || autoSendRef.current) return;
    autoSendRef.current = true;
    void sendQueued(queued).finally(() => {
      autoSendRef.current = false;
    });
    // sendQueued is recreated every render; the queued message and run state are what matter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queued, isFinishedCleanly]);

  const handleSendQueuedNow = () => {
    if (queued) void sendQueued(queued);
  };

  const handleRemoveQueued = () => setQueued(null);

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

  const composer = (
    <ChatComposer
      draft={draft}
      onDraftChange={setDraft}
      placeholder={sessionId ? 'Reply to Claude…' : 'Describe a change to the site…'}
      isHero={!sessionId}
      blockedReason={blockedReason({ isRunning, hasQueued: queued !== null, isRunnerReachable, health })}
      isBlocked={health?.logged_in === false}
      isRunning={isRunning && sessionId !== null}
      onSend={handleSend}
      onCancel={handleCancel}
      isCancelling={isCancelling}
    />
  );

  const notices = (
    <>
      {error ? <ErrorText role="alert">{error}</ErrorText> : null}
      {banner ? <ChatLoginBanner banner={banner} /> : null}
    </>
  );

  if (!sessionId) {
    return (
      <S.Panel $isCentered>
        <ChatWelcome
          composer={
            <S.Stack>
              {notices}
              {composer}
            </S.Stack>
          }
          onSuggestion={setDraft}
        />
      </S.Panel>
    );
  }

  const renderBody = () => {
    if (isMissing && connection !== 'open') return <FaintText>This chat could not be found.</FaintText>;
    if (items.length === 0) return <FaintText>{connection === 'open' ? 'No messages yet.' : 'Loading chat…'}</FaintText>;
    return <ChatThread items={items} isRunning={isRunning} />;
  };

  return (
    <S.Panel $isCentered={false}>
      {session ? (
        <S.Header>
          <S.Title>{cleanChatTitle(session.title)}</S.Title>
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
        {notices}
        {queued ? (
          <ChatQueuedMessage
            text={queued.text}
            imageCount={queued.imagePaths.length}
            isWaiting={isRunning}
            isSending={isSendingQueued}
            onSendNow={handleSendQueuedNow}
            onRemove={handleRemoveQueued}
          />
        ) : null}
        {composer}
      </S.Dock>
    </S.Panel>
  );
}
