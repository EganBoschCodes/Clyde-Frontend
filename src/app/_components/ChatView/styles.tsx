import styled from 'styled-components';

import { theme } from '@/styles/theme';

const SIDEBAR_WIDTH = '272px';

export const Layout = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${theme.spacing.xl};

  @media (min-width: ${theme.breakpoint.tablet}) {
    grid-template-columns: ${SIDEBAR_WIDTH} minmax(0, 1fr);
    align-items: start;
  }
`;

// Desktop only; phones open the same list in a sheet
export const Sidebar = styled.nav`
  display: none;

  @media (min-width: ${theme.breakpoint.tablet}) {
    position: sticky;
    top: calc(${theme.size.topBar} + ${theme.spacing.xl});
    height: calc(100dvh - ${theme.size.topBar} - ${theme.spacing.xl} * 2);
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.lg} ${theme.spacing.sm} ${theme.spacing.sm};
    border-radius: ${theme.radius.xl};
    border: 1px solid ${theme.colors.borderSubtle};
    background: ${theme.colors.surface};
    box-shadow: ${theme.shadow.card};
  }
`;

export const SidebarHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};
`;

export const SidebarTitle = styled.h2`
  margin: 0;
  font-size: ${theme.fontSize.base};
  font-weight: ${theme.fontWeight.semibold};
`;

export const Running = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textMuted};
`;

export const NewChatButton = styled.button<{ $isActive: boolean }>`
  min-height: ${theme.size.touch};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${({ $isActive }) => ($isActive ? theme.colors.accentSoft : theme.colors.surfaceRaised)};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 120ms ease, transform 120ms ease;

  &:hover {
    background: ${theme.colors.surfaceHover};
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

// Only the list scrolls, so the header and New chat stay put
export const SidebarScroll = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: ${theme.spacing.xs} 0 ${theme.spacing.sm};
`;

export const Main = styled.div`
  min-width: 0;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const MobileBar = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};

  @media (min-width: ${theme.breakpoint.tablet}) {
    display: none;
  }
`;

export const BarButton = styled.button`
  min-width: 0;
  min-height: ${theme.size.touchSm};
  display: inline-flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.lg};
  border-radius: ${theme.radius.full};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: transform 120ms ease;

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }

  & > svg {
    flex-shrink: 0;
  }
`;

export const BarLabel = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const SheetBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;
