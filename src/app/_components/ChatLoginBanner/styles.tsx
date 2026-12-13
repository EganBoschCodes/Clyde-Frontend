import styled, { css } from 'styled-components';

import type { LoginBannerTone } from '@/lib/chat/loginBanner';
import { theme } from '@/styles/theme';

const TONES = {
  warning: css`
    border-color: ${theme.colors.warningBorder};
    background: ${theme.colors.warningBg};
    color: ${theme.colors.warningText};
  `,
  danger: css`
    border-color: ${theme.colors.dangerBorder};
    background: ${theme.colors.dangerBg};
    color: ${theme.colors.dangerText};
  `,
} as const;

// Same box as ErrorBanner, sized to stay a couple of lines tall at 360px
export const Banner = styled.p<{ $tone: LoginBannerTone }>`
  margin: 0;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid;
  font-size: ${theme.fontSize.sm};
  line-height: 1.4;
  overflow-wrap: anywhere;
  ${({ $tone }) => TONES[$tone]}
`;

export const Code = styled.code`
  padding: 0 ${theme.spacing.xs};
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.accentSoft};
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.95em;
`;
