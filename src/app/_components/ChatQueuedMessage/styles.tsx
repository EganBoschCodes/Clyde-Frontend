import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Card = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.sm} ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.lg};
  border: 1px dashed ${theme.colors.borderStrong};
  background: ${theme.colors.surface};
`;

export const Icon = styled.span`
  flex-shrink: 0;
  display: grid;
  padding-top: 2px;
  color: ${theme.colors.textMuted};
`;

export const Body = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const Status = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textMuted};
`;

export const Text = styled.span`
  font-size: ${theme.fontSize.sm};
  color: ${theme.colors.text};
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow-wrap: anywhere;
`;

export const Meta = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;

export const Actions = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${theme.spacing.xs};
`;

export const Action = styled.button`
  min-height: ${theme.size.touchSm};
  padding: 0 ${theme.spacing.md};
  border-radius: ${theme.radius.full};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  cursor: pointer;
  touch-action: manipulation;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;
