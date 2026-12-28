import styled from 'styled-components';

import { theme } from '@/styles/theme';

const focusRing = `
  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Form = styled.form`
  position: relative;
  display: flex;
  flex-direction: column;
`;

// One rounded box holds the screenshots, the text and the toolbar, like a modern chat app
export const Box = styled.div<{ $isHero: boolean; $isDragging: boolean }>`
  display: flex;
  flex-direction: column;
  border-radius: ${theme.radius.xl};
  border: 1px solid ${({ $isDragging }) => ($isDragging ? theme.colors.accentText : theme.colors.borderStrong)};
  background: ${theme.colors.surface};
  box-shadow: ${({ $isHero }) => ($isHero ? `${theme.shadow.card}, ${theme.shadow.glow}` : theme.shadow.card)};
  transition: border-color 120ms ease;

  &:focus-within {
    border-color: ${theme.colors.textMuted};
  }
`;

// 16px text keeps iOS Safari from zooming on focus
export const TextArea = styled.textarea<{ $isHero: boolean }>`
  width: 100%;
  min-height: ${({ $isHero }) => ($isHero ? '88px' : theme.size.touch)};
  max-height: 220px;
  padding: ${theme.spacing.md} ${theme.spacing.lg} ${theme.spacing.xs};
  border: 0;
  background: transparent;
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.base};
  line-height: 22px;
  resize: none;
  overflow-y: auto;

  &::placeholder {
    color: ${theme.colors.textFaint};
  }

  /* The box shows focus with its border, so the field itself needs no ring */
  &:focus-visible {
    outline: none;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: ${theme.spacing.xs} ${theme.spacing.sm} ${theme.spacing.sm};
`;

export const IconButton = styled.button`
  flex-shrink: 0;
  width: ${theme.size.touchSm};
  height: ${theme.size.touchSm};
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: ${theme.radius.full};
  background: transparent;
  color: ${theme.colors.textMuted};
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 120ms ease, color 120ms ease;

  &:hover {
    background: ${theme.colors.surfaceHover};
    color: ${theme.colors.text};
  }

  ${focusRing}
`;

export const Hint = styled.p<{ $isAlert: boolean }>`
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: ${theme.fontSize.xs};
  line-height: 1.35;
  color: ${({ $isAlert }) => ($isAlert ? theme.colors.dangerText : theme.colors.textMuted)};
`;

// The idle tip is only useful with a keyboard and a mouse
export const Tip = styled.span`
  color: ${theme.colors.textFaint};

  @media (hover: none) {
    display: none;
  }
`;

export const SendButton = styled.button`
  flex-shrink: 0;
  width: ${theme.size.touchSm};
  height: ${theme.size.touchSm};
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid ${theme.colors.accent};
  border-radius: ${theme.radius.full};
  background: ${theme.colors.accent};
  color: ${theme.colors.onAccent};
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 120ms ease, opacity 120ms ease, transform 120ms ease;

  &:hover:not(:disabled) {
    background: ${theme.colors.accentHover};
  }

  &:active:not(:disabled) {
    transform: scale(0.92);
  }

  &:disabled {
    background: ${theme.colors.surfaceRaised};
    border-color: ${theme.colors.borderStrong};
    color: ${theme.colors.textFaint};
    cursor: not-allowed;
  }

  ${focusRing}
`;

export const StopButton = styled.button`
  flex-shrink: 0;
  min-height: ${theme.size.touchSm};
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.xs};
  padding: 0 ${theme.spacing.md};
  border: 1px solid ${theme.colors.dangerBorder};
  border-radius: ${theme.radius.full};
  background: transparent;
  color: ${theme.colors.dangerText};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
  cursor: pointer;
  touch-action: manipulation;
  transition: opacity 120ms ease, transform 120ms ease;

  &:active:not(:disabled) {
    transform: scale(0.96);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${focusRing}
`;

export const DropLabel = styled.p`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  border-radius: ${theme.radius.xl};
  background: ${theme.colors.scrim};
  color: ${theme.colors.text};
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
  pointer-events: none;
`;
