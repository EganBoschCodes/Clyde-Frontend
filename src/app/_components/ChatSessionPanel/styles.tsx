import styled from 'styled-components';

import { theme } from '@/styles/theme';

const THREAD_MAX_WIDTH = '760px';

export const Panel = styled.section<{ $isCentered: boolean }>`
  flex: 1;
  min-width: 0;
  width: 100%;
  max-width: ${THREAD_MAX_WIDTH};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  /* The new-chat screen fills the viewport so its composer can sit in the middle */
  min-height: ${({ $isCentered }) =>
    $isCentered ? `calc(100dvh - ${theme.size.tabBar} - ${theme.spacing.xxxl} * 3)` : 'auto'};

  @media (min-width: ${theme.breakpoint.tablet}) {
    min-height: ${({ $isCentered }) =>
      $isCentered ? `calc(100dvh - ${theme.size.topBar} - ${theme.spacing.xxxl} * 3)` : 'auto'};
  }
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  min-width: 0;
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.borderSubtle};
`;

export const Title = styled.h2`
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: ${theme.fontSize.lg};
  font-weight: ${theme.fontWeight.semibold};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

// Sticks above the bottom tab bar on phones and to the viewport bottom on desktop.
// The fade lets the thread scroll under it without a hard edge.
export const Dock = styled.div`
  position: sticky;
  bottom: calc(${theme.size.tabBar} + env(safe-area-inset-bottom, 0px));
  z-index: ${theme.zIndex.banner};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-top: auto;
  padding: ${theme.spacing.lg} 0 ${theme.spacing.md};
  background: linear-gradient(to bottom, transparent, ${theme.colors.background} ${theme.spacing.lg});

  @media (min-width: ${theme.breakpoint.tablet}) {
    bottom: 0;
    padding-bottom: ${theme.spacing.lg};
  }
`;

export const JumpButton = styled.button`
  position: absolute;
  top: calc(-${theme.size.touchSm} + ${theme.spacing.xs});
  left: 50%;
  transform: translateX(-50%);
  min-height: ${theme.size.touchSm};
  padding: 0 ${theme.spacing.lg};
  border-radius: ${theme.radius.full};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  box-shadow: ${theme.shadow.card};
  cursor: pointer;
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Notice = styled.p`
  margin: 0;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.textMuted};
  font-size: ${theme.fontSize.sm};
`;
