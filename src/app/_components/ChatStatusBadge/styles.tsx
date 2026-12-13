import styled, { css, keyframes } from 'styled-components';

import type { ChatSessionStatus } from '@/lib/chat/types';
import { theme } from '@/styles/theme';

const pulse = keyframes`
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
`;

function badgeTone(status: ChatSessionStatus) {
  if (status === 'running') {
    return css`
      border-color: ${theme.colors.borderStrong};
      background: ${theme.colors.accentSoft};
      color: ${theme.colors.text};
    `;
  }
  if (status === 'error') {
    return css`
      border-color: ${theme.colors.dangerBorder};
      background: ${theme.colors.dangerBg};
      color: ${theme.colors.dangerText};
    `;
  }
  return css`
    border-color: ${theme.colors.borderSubtle};
    background: transparent;
    color: ${theme.colors.textMuted};
  `;
}

export const Badge = styled.span<{ $status: ChatSessionStatus }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px ${theme.spacing.sm};
  border: 1px solid;
  border-radius: ${theme.radius.full};
  font-size: ${theme.fontSize.xs};
  font-weight: ${theme.fontWeight.medium};
  line-height: 18px;
  white-space: nowrap;
  ${({ $status }) => badgeTone($status)}
`;

export const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: ${theme.radius.full};
  background: currentColor;
  animation: ${pulse} 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
