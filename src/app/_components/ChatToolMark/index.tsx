import type { ToolState } from '@/lib/chat/toolStepState';

import * as S from './styles';

const STATE_LABEL: Record<ToolState, string> = {
  running: 'Running',
  ok: 'Succeeded',
  failed: 'Failed',
  stopped: 'Stopped',
};

const STATE_MARK: Record<ToolState, string> = {
  running: '',
  ok: '✓',
  failed: '✕',
  stopped: '–',
};

interface ChatToolMarkProps {
  state: ToolState;
}

export default function ChatToolMark({ state }: ChatToolMarkProps) {
  return (
    <S.Mark $state={state} role="img" aria-label={STATE_LABEL[state]}>
      {state === 'running' ? <S.Dot /> : STATE_MARK[state]}
    </S.Mark>
  );
}
