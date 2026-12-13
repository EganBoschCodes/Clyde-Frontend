'use client';

import { formatChatTime } from '@/lib/chat/formatChatTime';
import type { ChatSession } from '@/lib/chat/types';

import ChatStatusBadge from '../ChatStatusBadge';
import { FaintText } from '../shared/Section';
import * as S from './styles';

const UNTITLED = 'Untitled chat';

interface ChatSessionListProps {
  sessions: readonly ChatSession[] | null;
  isRunnerReachable: boolean | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ChatSessionList({ sessions, isRunnerReachable, selectedId, onSelect }: ChatSessionListProps) {
  if (!sessions && isRunnerReachable === false) return <FaintText>The chat runner is offline.</FaintText>;
  if (!sessions) return <FaintText>Loading chats…</FaintText>;
  if (sessions.length === 0) return <FaintText>No chats yet.</FaintText>;

  const renderSession = (session: ChatSession) => {
    const isSelected = session.id === selectedId;
    const handleClick = () => onSelect(session.id);
    return (
      <li key={session.id}>
        <S.Item
          type="button"
          onClick={handleClick}
          $isSelected={isSelected}
          aria-current={isSelected ? 'true' : undefined}
          data-autofocus={isSelected ? '' : undefined}
        >
          <S.ItemTop>
            <S.Title>{session.title || UNTITLED}</S.Title>
            <ChatStatusBadge status={session.status} />
          </S.ItemTop>
          <S.Meta>{formatChatTime(session.updated_at)}</S.Meta>
        </S.Item>
      </li>
    );
  };

  return <S.List>{sessions.map(renderSession)}</S.List>;
}
