import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Panel = styled.section`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  min-width: 0;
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

export const Intro = styled.p`
  margin: 0;
  font-size: ${theme.fontSize.sm};
  line-height: 1.5;
  color: ${theme.colors.textMuted};
`;

// Sticks above the bottom tab bar on phones and to the viewport bottom on desktop
export const Dock = styled.div`
  position: sticky;
  bottom: calc(${theme.size.tabBar} + env(safe-area-inset-bottom, 0px));
  z-index: ${theme.zIndex.banner};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  margin-top: auto;
  padding: ${theme.spacing.md} 0;
  background: ${theme.colors.background};
  border-top: 1px solid ${theme.colors.borderSubtle};

  @media (min-width: ${theme.breakpoint.tablet}) {
    bottom: 0;
    padding-bottom: ${theme.spacing.lg};
  }
`;

export const JumpButton = styled.button`
  position: absolute;
  top: calc(-${theme.size.touchSm} - ${theme.spacing.sm});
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
