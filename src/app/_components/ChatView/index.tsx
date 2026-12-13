'use client';

import { useCallback, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { useChatSessions } from '@/lib/chat/useChatSessions';

import ChatSessionList from '../ChatSessionList';
import ChatSessionPanel from '../ChatSessionPanel';
import { Button } from '../shared/Control';
import Sheet from '../shared/Sheet';
import * as S from './styles';

const SESSION_PARAM = 's';
const CHAT_PATH = '/chat';

export default function ChatView() {
  const searchParams = useSearchParams();
  const selectedId = searchParams.get(SESSION_PARAM);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [isListOpen, setIsListOpen] = useState(false);
  const { sessions, health, isRunnerReachable, refresh } = useChatSessions(pendingId !== null);

  const selected = sessions?.find(session => session.id === selectedId) ?? null;
  const runningCount = sessions?.filter(session => session.status === 'running').length ?? 0;

  // The URL is the source of truth for the open chat, so a reload resumes it
  const selectSession = (id: string | null) => {
    const url = id ? `${CHAT_PATH}?${SESSION_PARAM}=${encodeURIComponent(id)}` : CHAT_PATH;
    window.history.pushState(null, '', url);
    setIsListOpen(false);
  };

  // Treat a just-started run as running until a fresh session list confirms its status
  const markPending = async (id: string) => {
    setPendingId(id);
    await refresh();
    setPendingId(current => (current === id ? null : current));
  };

  const handleStarted = (id: string) => {
    selectSession(id);
    void markPending(id);
  };

  const handleSent = (id: string) => {
    void markPending(id);
  };

  const handleActivity = useCallback(() => {
    void refresh();
  }, [refresh]);

  const handleNewChat = () => selectSession(null);
  const handleOpenList = () => setIsListOpen(true);
  const handleCloseList = () => setIsListOpen(false);

  const list = (
    <ChatSessionList
      sessions={sessions}
      isRunnerReachable={isRunnerReachable}
      selectedId={selectedId}
      onSelect={selectSession}
    />
  );

  return (
    <S.Layout>
      <S.Sidebar aria-label="Chats">
        <Button type="button" $tone="primary" onClick={handleNewChat}>
          New chat
        </Button>
        {list}
      </S.Sidebar>
      <S.Main>
        <S.MobileBar>
          <S.BarButton type="button" onClick={handleOpenList} aria-haspopup="dialog">
            Chats{runningCount > 0 ? ` · ${runningCount} running` : ''}
          </S.BarButton>
          <S.BarButton type="button" $tone="primary" onClick={handleNewChat}>
            New chat
          </S.BarButton>
        </S.MobileBar>
        <ChatSessionPanel
          key={selectedId ?? 'new'}
          sessionId={selectedId}
          session={selected}
          isSessionListLoaded={sessions !== null}
          health={health}
          isRunnerReachable={isRunnerReachable}
          isPending={pendingId !== null && pendingId === selectedId}
          onStarted={handleStarted}
          onSent={handleSent}
          onActivity={handleActivity}
        />
      </S.Main>
      {isListOpen ? (
        <Sheet title="Chats" onClose={handleCloseList}>
          {list}
        </Sheet>
      ) : null}
    </S.Layout>
  );
}
