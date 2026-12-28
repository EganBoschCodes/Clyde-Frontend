import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Group = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.button`
  min-height: ${theme.size.touchSm};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  padding: 0 ${theme.spacing.sm};
  border: 0;
  border-radius: ${theme.radius.md};
  background: transparent;
  color: ${theme.colors.textMuted};
  font: inherit;
  font-size: ${theme.fontSize.sm};
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 120ms ease;

  &:hover {
    background: ${theme.colors.surfaceHover};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Label = styled.span`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const Chevron = styled.span<{ $isOpen: boolean }>`
  flex-shrink: 0;
  color: ${theme.colors.textFaint};
  transform: rotate(${({ $isOpen }) => ($isOpen ? '90deg' : '0deg')});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

// The left rule ties the steps to their header, like a timeline
export const Steps = styled.ul`
  margin: 0 0 0 15px;
  padding: 0 0 0 ${theme.spacing.sm};
  list-style: none;
  border-left: 1px solid ${theme.colors.borderStrong};
  display: flex;
  flex-direction: column;
  gap: 2px;

  &[hidden] {
    display: none;
  }
`;
