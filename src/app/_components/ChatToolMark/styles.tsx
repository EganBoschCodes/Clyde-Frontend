import styled, { keyframes } from 'styled-components';

import type { ToolState } from '@/lib/chat/toolStepState';
import { theme } from '@/styles/theme';

const pulse = keyframes`
  0%, 100% { opacity: 0.35; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1); }
`;

function markColor(state: ToolState): string {
  if (state === 'failed') return theme.colors.dangerText;
  if (state === 'ok') return theme.colors.textMuted;
  if (state === 'running') return theme.colors.text;
  return theme.colors.textFaint;
}

export const Mark = styled.span<{ $state: ToolState }>`
  flex-shrink: 0;
  width: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: ${theme.fontWeight.semibold};
  color: ${({ $state }) => markColor($state)};
`;

export const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: ${theme.radius.full};
  background: currentColor;
  animation: ${pulse} 1.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
