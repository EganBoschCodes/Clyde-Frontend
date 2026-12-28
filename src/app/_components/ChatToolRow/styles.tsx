import styled from 'styled-components';

import { theme } from '@/styles/theme';

const MONO = 'var(--font-geist-mono), ui-monospace, monospace';

export const Chevron = styled.span`
  flex-shrink: 0;
  color: ${theme.colors.textFaint};
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Row = styled.details`
  min-width: 0;
  border-radius: ${theme.radius.md};

  &[open] {
    background: ${theme.colors.surface};
  }

  &[open] ${Chevron} {
    transform: rotate(90deg);
  }
`;

export const Summary = styled.summary`
  min-height: ${theme.size.touchSm};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.sm};
  list-style: none;
  cursor: pointer;
  font-size: ${theme.fontSize.sm};
  border-radius: ${theme.radius.md};
  -webkit-tap-highlight-color: transparent;
  transition: background 120ms ease;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: ${theme.colors.surfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Verb = styled.span`
  flex-shrink: 0;
  color: ${theme.colors.text};
  font-weight: ${theme.fontWeight.medium};
`;

export const Target = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${MONO};
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textMuted};
`;

export const Detail = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.sm} ${theme.spacing.sm};
`;

const Block = styled.pre`
  margin: 0;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.sm};
  font-family: ${MONO};
  font-size: ${theme.fontSize.xs};
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const Input = styled(Block)<{ $isCommand: boolean }>`
  background: ${({ $isCommand }) => ($isCommand ? theme.colors.background : 'transparent')};
  border: 1px solid ${theme.colors.borderSubtle};
  color: ${theme.colors.text};
`;

export const Prompt = styled.span`
  color: ${theme.colors.textFaint};
  user-select: none;
`;

export const Output = styled(Block)<{ $isFailed: boolean }>`
  background: ${({ $isFailed }) => ($isFailed ? theme.colors.dangerBg : theme.colors.background)};
  border: 1px solid ${({ $isFailed }) => ($isFailed ? theme.colors.dangerBorder : theme.colors.borderSubtle)};
  color: ${({ $isFailed }) => ($isFailed ? theme.colors.dangerText : theme.colors.textMuted)};
  max-height: 240px;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const Faint = styled.span`
  padding: 0 ${theme.spacing.xs};
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;
