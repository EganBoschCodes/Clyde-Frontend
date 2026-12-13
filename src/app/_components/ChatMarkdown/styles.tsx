import styled, { css } from 'styled-components';

import { theme } from '@/styles/theme';

const listStyles = css`
  margin: 0;
  padding-left: ${theme.spacing.xl};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const Body = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
  font-size: ${theme.fontSize.base};
  line-height: 1.5;
  color: ${theme.colors.text};
  overflow-wrap: anywhere;
`;

export const Paragraph = styled.p`
  margin: 0;
  white-space: pre-wrap;
`;

export const Heading = styled.p`
  margin: ${theme.spacing.xs} 0 0;
  font-weight: ${theme.fontWeight.semibold};
`;

export const List = styled.ul`
  ${listStyles}
`;

export const OrderedList = styled.ol`
  ${listStyles}
`;

export const InlineCode = styled.code`
  padding: 1px 5px;
  border-radius: ${theme.radius.sm};
  background: ${theme.colors.surfaceRaised};
  font-family: var(--font-geist-mono), ui-monospace, monospace;
  font-size: 0.875em;
`;

export const CodeBlock = styled.pre`
  margin: 0;
  padding: ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surface};
  font-family: var(--font-geist-mono), ui-monospace, monospace;
  font-size: ${theme.fontSize.sm};
  line-height: 1.45;
  overflow-x: auto;
  overscroll-behavior-x: contain;
`;

export const Link = styled.a`
  color: ${theme.colors.text};
  text-decoration: underline;
  text-underline-offset: 2px;

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;
