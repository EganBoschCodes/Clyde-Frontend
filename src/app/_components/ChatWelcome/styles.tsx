import styled from 'styled-components';

import { theme } from '@/styles/theme';

const MAX_WIDTH = '680px';

// Centred in the space left under the page header and above the tab bar
export const Welcome = styled.div`
  flex: 1;
  width: 100%;
  max-width: ${MAX_WIDTH};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${theme.spacing.lg};
  padding: ${theme.spacing.xl} 0 ${theme.spacing.xxl};
`;

export const Heading = styled.h2`
  margin: 0;
  font-size: ${theme.fontSize.xxl};
  font-weight: ${theme.fontWeight.bold};
  letter-spacing: -0.03em;
  line-height: 1.15;
  text-align: center;
`;

export const Lede = styled.p`
  margin: 0 auto;
  max-width: 52ch;
  font-size: ${theme.fontSize.sm};
  line-height: 1.5;
  color: ${theme.colors.textMuted};
  text-align: center;
`;

export const ComposerSlot = styled.div`
  margin-top: ${theme.spacing.sm};
`;

export const Suggestions = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${theme.spacing.sm};

  @media (min-width: ${theme.breakpoint.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Suggestion = styled.button`
  width: 100%;
  min-height: ${theme.size.touch};
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surface};
  color: ${theme.colors.textMuted};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease, transform 120ms ease;

  &:hover {
    background: ${theme.colors.surfaceRaised};
    color: ${theme.colors.text};
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;
