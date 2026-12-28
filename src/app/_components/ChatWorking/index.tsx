'use client';

import { formatDuration } from '@/lib/chat/formatDuration';
import { useElapsedMs } from '@/lib/chat/useElapsedMs';

import * as S from './styles';

interface ChatWorkingProps {
  startedAt: string | number | null;
  // The step running right now, e.g. "Ran git status"
  activity: string | null;
}

export default function ChatWorking({ startedAt, activity }: ChatWorkingProps) {
  const elapsedMs = useElapsedMs(startedAt);

  return (
    <S.Row>
      <S.Dots aria-hidden="true">
        <span />
        <span />
        <span />
      </S.Dots>
      <S.Text>
        <span role="status">Working…</span>
        {elapsedMs !== null ? <S.Elapsed aria-hidden="true">{formatDuration(elapsedMs)}</S.Elapsed> : null}
        {activity ? <S.Activity>{activity}</S.Activity> : null}
      </S.Text>
    </S.Row>
  );
}
