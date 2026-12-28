'use client';

import { useId, useState } from 'react';

import type { ToolStep } from '@/lib/chat/buildThreadItems';
import { summarizeToolSteps } from '@/lib/chat/summarizeToolSteps';
import { toolGroupState } from '@/lib/chat/toolStepState';

import ChatToolMark from '../ChatToolMark';
import ChatToolRow from '../ChatToolRow';
import * as S from './styles';

interface ChatToolGroupProps {
  steps: readonly ToolStep[];
  isLive: boolean;
}

// A run of back-to-back tool calls: open while Claude is working on it, folded once it moves on,
// unless the user has opened or closed it by hand
export default function ChatToolGroup({ steps, isLive }: ChatToolGroupProps) {
  const [userOpen, setUserOpen] = useState<boolean | null>(null);
  const listId = useId();
  const isOpen = userOpen ?? isLive;
  const state = toolGroupState(steps, isLive);

  const handleToggle = () => setUserOpen(!isOpen);

  const renderStep = (step: ToolStep) => (
    <li key={step.key}>
      <ChatToolRow step={step} isLive={isLive} />
    </li>
  );

  if (steps.length === 1 && steps[0]) return <ChatToolRow step={steps[0]} isLive={isLive} />;

  return (
    <S.Group>
      <S.Header type="button" aria-expanded={isOpen} aria-controls={listId} onClick={handleToggle}>
        <ChatToolMark state={state} />
        <S.Label>{summarizeToolSteps(steps)}</S.Label>
        <S.Chevron $isOpen={isOpen} aria-hidden="true">
          ›
        </S.Chevron>
      </S.Header>
      <S.Steps id={listId} hidden={!isOpen}>
        {steps.map(renderStep)}
      </S.Steps>
    </S.Group>
  );
}
