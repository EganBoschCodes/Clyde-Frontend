import styled, { css } from 'styled-components';

import { CHRISTMAS_SELECTOR } from '@/lib/holiday/holidayMode';
import { theme } from '@/styles/theme';

export const screenStyles = css`
  flex: 1;
  background: ${theme.colors.background};
  color: ${theme.colors.text};
`;

export const mainStyles = css<{ $isWide: boolean }>`
  margin: 0 auto;
  width: 100%;
  max-width: ${({ $isWide }) => ($isWide ? theme.maxWidth.wide : theme.maxWidth.main)};
  padding: max(${theme.spacing.lg}, env(safe-area-inset-top, 0px)) ${theme.spacing.lg}
    calc(${theme.size.tabBar} + env(safe-area-inset-bottom, 0px) + ${theme.spacing.xl});
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xl};

  /* Phones: room for the Christmas light string hung across the top of the page */
  @media not all and (min-width: ${theme.breakpoint.tablet}) {
    ${CHRISTMAS_SELECTOR} & {
      padding-top: calc(max(${theme.spacing.lg}, env(safe-area-inset-top, 0px)) + ${theme.spacing.xxl});
    }
  }

  @media (min-width: ${theme.breakpoint.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.xl} ${theme.spacing.xxl};
    gap: ${theme.spacing.xl};
  }
`;

export const Screen = styled.div`
  ${screenStyles}
`;

export const Main = styled.main<{ $isWide: boolean }>`
  ${mainStyles}
`;
