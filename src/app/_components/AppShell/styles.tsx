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

// Phones only: the light string hangs across the top of the page and scrolls away with it
export const TopLights = styled.div`
  position: absolute;
  inset: env(safe-area-inset-top, 0px) 0 auto 0;
  z-index: ${theme.zIndex.lights};
  pointer-events: none;

  @media (min-width: ${theme.breakpoint.tablet}) {
    display: none;
  }
`;
