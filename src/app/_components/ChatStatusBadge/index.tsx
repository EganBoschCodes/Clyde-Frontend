import type { ChatSessionStatus } from '@/lib/chat/types';

import * as S from './styles';

function statusLabel(status: ChatSessionStatus): string {
  switch (status) {
    case 'running':
      return 'Running';
    case 'done':
      return 'Done';
    case 'error':
      return 'Error';
    case 'cancelled':
      return 'Cancelled';
    case 'interrupted':
      return 'Interrupted';
    default: {
      const _exhaustive: never = status;
      throw new Error(`Unhandled chat status: ${String(_exhaustive)}`);
    }
  }
}

interface ChatStatusBadgeProps {
  status: ChatSessionStatus;
}

export default function ChatStatusBadge({ status }: ChatStatusBadgeProps) {
  return (
    <S.Badge $status={status}>
      {status === 'running' ? <S.Dot aria-hidden="true" /> : null}
      {statusLabel(status)}
    </S.Badge>
  );
}
