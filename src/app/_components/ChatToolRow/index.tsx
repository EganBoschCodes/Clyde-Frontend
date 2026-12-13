import type { ToolResultEvent, ToolUseEvent } from '@/lib/chat/types';

import * as S from './styles';

type ToolState = 'pending' | 'ok' | 'failed';

const STATE_LABEL: Record<ToolState, string> = {
  pending: 'Running',
  ok: 'Succeeded',
  failed: 'Failed',
};

const STATE_MARK: Record<ToolState, string> = {
  pending: '…',
  ok: '✓',
  failed: '✕',
};

function toolState(result: ToolResultEvent | null): ToolState {
  if (!result) return 'pending';
  return result.ok ? 'ok' : 'failed';
}

interface ChatToolRowProps {
  use: ToolUseEvent | null;
  result: ToolResultEvent | null;
}

export default function ChatToolRow({ use, result }: ChatToolRowProps) {
  const state = toolState(result);
  const name = use?.tool || 'Tool';
  const summary = use?.summary || result?.summary || '';

  return (
    <S.Row>
      <S.Summary>
        <S.Mark $state={state} role="img" aria-label={STATE_LABEL[state]}>
          {STATE_MARK[state]}
        </S.Mark>
        <S.Name>{name}</S.Name>
        <S.Preview>{summary}</S.Preview>
        <S.Chevron aria-hidden="true">›</S.Chevron>
      </S.Summary>
      <S.Detail>
        {use?.summary ? <S.DetailText>{use.summary}</S.DetailText> : null}
        {result?.summary ? (
          <S.ResultText $isFailed={!result.ok}>{result.summary}</S.ResultText>
        ) : (
          <S.Faint>{result ? 'No output' : 'Waiting for result…'}</S.Faint>
        )}
      </S.Detail>
    </S.Row>
  );
}
