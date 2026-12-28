import styled, { keyframes } from 'styled-components';

import { theme } from '@/styles/theme';

const MONO = 'var(--font-geist-mono), ui-monospace, monospace';

const bounce = keyframes`
  0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-3px); }
`;

export const Row = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.fontSize.sm};
  color: ${theme.colors.textMuted};
`;

export const Dots = styled.span`
  flex-shrink: 0;
  width: 16px;
  display: inline-flex;
  justify-content: center;
  gap: 2px;

  & > span {
    width: 4px;
    height: 4px;
    border-radius: ${theme.radius.full};
    background: ${theme.colors.text};
    animation: ${bounce} 1.2s ease-in-out infinite;
  }

  & > span:nth-child(2) {
    animation-delay: 0.15s;
  }

  & > span:nth-child(3) {
    animation-delay: 0.3s;
  }

  @media (prefers-reduced-motion: reduce) {
    & > span {
      animation: none;
      opacity: 0.7;
    }
  }
`;

export const Text = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: ${theme.spacing.sm};
`;

export const Elapsed = styled.span`
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  color: ${theme.colors.textFaint};
`;

export const Activity = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${MONO};
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;
