import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Thread = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

export const UserRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${theme.spacing.xs};
  padding-left: ${theme.spacing.xxl};
`;

export const UserBubble = styled.p`
  margin: 0;
  max-width: 100%;
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.radius.xl} ${theme.radius.xl} ${theme.radius.sm} ${theme.radius.xl};
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font-size: ${theme.fontSize.base};
  line-height: 1.45;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const SystemLine = styled.p<{ $tone?: 'muted' | 'danger' }>`
  margin: 0;
  font-size: ${theme.fontSize.xs};
  line-height: 1.4;
  color: ${({ $tone }) => ($tone === 'danger' ? theme.colors.dangerText : theme.colors.textFaint)};
  overflow-wrap: anywhere;
`;

export const AuthBadge = styled.p<{ $isOk: boolean }>`
  margin: 0;
  align-self: flex-start;
  padding: 2px ${theme.spacing.sm};
  border-radius: ${theme.radius.full};
  border: 1px solid ${({ $isOk }) => ($isOk ? theme.colors.borderSubtle : theme.colors.dangerBorder)};
  background: ${({ $isOk }) => ($isOk ? 'transparent' : theme.colors.dangerBg)};
  color: ${({ $isOk }) => ($isOk ? theme.colors.textMuted : theme.colors.dangerText)};
  font-size: ${theme.fontSize.xs};
  line-height: 18px;
`;
