import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const StatusBarBackdrop = styled.div`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: ${theme.zIndex.statusBar};
  height: env(safe-area-inset-top, 0px);
  background: ${theme.colors.background};
  pointer-events: none;
`;

// Phones only: the light string hangs across the top of the page, clear of the blurred status-bar edge, and scrolls away with it
export const TopLights = styled.div`
  position: absolute;
  inset: calc(env(safe-area-inset-top, 0px) + ${theme.spacing.md}) 0 auto 0;
  z-index: ${theme.zIndex.lights};
  pointer-events: none;

  @media (min-width: ${theme.breakpoint.tablet}) {
    display: none;
  }
`;
