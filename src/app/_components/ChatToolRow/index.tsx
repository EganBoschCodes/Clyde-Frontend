import type { ToolStep } from '@/lib/chat/buildThreadItems';
import { describeTool, shortenPaths } from '@/lib/chat/describeTool';
import { toolStepState } from '@/lib/chat/toolStepState';

import ChatToolMark from '../ChatToolMark';
import * as S from './styles';

interface ChatToolRowProps {
  step: ToolStep;
  isLive: boolean;
}

export default function ChatToolRow({ step, isLive }: ChatToolRowProps) {
  const { use, result } = step;
  const state = toolStepState(step, isLive);
  const description = describeTool(use?.tool ?? '', use?.summary ?? '');
  const output = result ? shortenPaths(result.summary) : '';

  const renderOutput = () => {
    if (output) return <S.Output $isFailed={result?.ok === false}>{output}</S.Output>;
    if (result) return <S.Faint>No output</S.Faint>;
    if (state === 'stopped') return <S.Faint>Stopped before it finished</S.Faint>;
    return <S.Faint>Running…</S.Faint>;
  };

  return (
    <S.Row>
      <S.Summary>
        <ChatToolMark state={state} />
        <S.Verb>{description.verb}</S.Verb>
        <S.Target>{description.target}</S.Target>
        <S.Chevron aria-hidden="true">›</S.Chevron>
      </S.Summary>
      <S.Detail>
        {description.target ? (
          <S.Input $isCommand={description.isCommand}>
            {description.isCommand ? <S.Prompt aria-hidden="true">$ </S.Prompt> : null}
            {description.target}
          </S.Input>
        ) : null}
        {renderOutput()}
      </S.Detail>
    </S.Row>
  );
}
