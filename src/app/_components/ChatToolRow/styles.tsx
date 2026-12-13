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
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surface};

  &[open] ${Chevron} {
    transform: rotate(90deg);
  }
`;

export const Summary = styled.summary`
  min-height: ${theme.size.touchSm};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};
  list-style: none;
  cursor: pointer;
  font-size: ${theme.fontSize.sm};
  -webkit-tap-highlight-color: transparent;

  &::-webkit-details-marker {
    display: none;
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
    border-radius: ${theme.radius.md};
  }
`;

export const Mark = styled.span<{ $state: 'pending' | 'ok' | 'failed' }>`
  flex-shrink: 0;
  width: 16px;
  text-align: center;
  font-weight: ${theme.fontWeight.semibold};
  color: ${({ $state }) => {
    if ($state === 'failed') return theme.colors.dangerText;
    if ($state === 'ok') return theme.colors.textMuted;
    return theme.colors.textFaint;
  }};
`;

export const Name = styled.span`
  flex-shrink: 0;
  font-family: ${MONO};
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.text};
`;

export const Preview = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: ${theme.colors.textMuted};
`;

export const Detail = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md} ${theme.spacing.md};
`;

export const DetailText = styled.pre`
  margin: 0;
  font-family: ${MONO};
  font-size: ${theme.fontSize.xs};
  line-height: 1.5;
  color: ${theme.colors.textMuted};
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const ResultText = styled(DetailText)<{ $isFailed: boolean }>`
  padding-top: ${theme.spacing.sm};
  border-top: 1px solid ${theme.colors.borderSubtle};
  color: ${({ $isFailed }) => ($isFailed ? theme.colors.dangerText : theme.colors.textMuted)};
  max-height: 240px;
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const Faint = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;
