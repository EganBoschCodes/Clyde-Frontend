import styled from 'styled-components';

import { theme } from '@/styles/theme';

import { Button } from '../shared/Control';

const SIDEBAR_WIDTH = '280px';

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
    max-height: calc(100dvh - ${theme.size.topBar} - ${theme.spacing.xl} * 2);
    display: flex;
    flex-direction: column;
    gap: ${theme.spacing.md};
    padding: ${theme.spacing.md};
    border-radius: ${theme.radius.xl};
    border: 1px solid ${theme.colors.borderSubtle};
    background: ${theme.colors.surface};
    box-shadow: ${theme.shadow.card};
    overflow-y: auto;
    overscroll-behavior: contain;
  }
`;

export const Main = styled.div`
  min-width: 0;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

export const MobileBar = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: ${theme.spacing.sm};

  @media (min-width: ${theme.breakpoint.tablet}) {
    display: none;
  }
`;

export const BarButton = styled(Button)`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
