'use client';

import { useId, useState, type ChangeEvent } from 'react';

import { cleanChatTitle } from '@/lib/chat/cleanChatTitle';
import { formatChatTime } from '@/lib/chat/formatChatTime';
import { groupChatSessions, type ChatSessionGroup } from '@/lib/chat/groupChatSessions';
import type { ChatSession } from '@/lib/chat/types';

import ChatIcon from '../ChatIcon';
import ChatStatusBadge from '../ChatStatusBadge';
import { FaintText } from '../shared/Section';
import * as S from './styles';

// Searching only pays off once the list is long enough to scroll
const SEARCH_THRESHOLD = 6;

interface ChatSessionListProps {
  sessions: readonly ChatSession[] | null;
  isRunnerReachable: boolean | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ChatSessionList({ sessions, isRunnerReachable, selectedId, onSelect }: ChatSessionListProps) {
  const [query, setQuery] = useState('');
  const searchId = useId();

  if (!sessions && isRunnerReachable === false) return <FaintText>The chat runner is offline.</FaintText>;
  if (!sessions) return <FaintText>Loading chats…</FaintText>;
  if (sessions.length === 0) return <FaintText>No chats yet. Start one and it will show up here.</FaintText>;

  const needle = query.trim().toLowerCase();
  const matches = needle ? sessions.filter(session => cleanChatTitle(session.title).toLowerCase().includes(needle)) : sessions;
  const groups = groupChatSessions(matches);

  const handleQuery = (e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value);
  const handleClear = () => setQuery('');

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
          <S.Title>{cleanChatTitle(session.title)}</S.Title>
          <S.Meta>
            <S.Time>{formatChatTime(session.updated_at)}</S.Time>
            {session.status !== 'done' ? <ChatStatusBadge status={session.status} /> : null}
          </S.Meta>
        </S.Item>
      </li>
    );
  };

  const renderGroup = (group: ChatSessionGroup) => (
    <S.Group key={group.label}>
      <S.GroupLabel>{group.label}</S.GroupLabel>
      <S.List>{group.sessions.map(renderSession)}</S.List>
    </S.Group>
  );

  return (
    <S.Wrapper>
      {sessions.length >= SEARCH_THRESHOLD ? (
        <S.Search>
          <S.SearchIcon>
            <ChatIcon name="search" size={18} />
          </S.SearchIcon>
          <S.SearchInput
            id={searchId}
            type="search"
            value={query}
            onChange={handleQuery}
            placeholder="Search chats"
            aria-label="Search chats"
            autoComplete="off"
          />
          {query ? (
            <S.ClearButton type="button" onClick={handleClear} aria-label="Clear search">
              <ChatIcon name="close" size={16} />
            </S.ClearButton>
          ) : null}
        </S.Search>
      ) : null}
      {groups.length > 0 ? groups.map(renderGroup) : <FaintText>No chats match “{query.trim()}”.</FaintText>}
    </S.Wrapper>
  );
}
