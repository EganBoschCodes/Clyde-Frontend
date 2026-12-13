import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const Item = styled.button<{ $isSelected: boolean }>`
  width: 100%;
  min-height: ${theme.size.touch};
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid ${({ $isSelected }) => ($isSelected ? theme.colors.borderStrong : 'transparent')};
  background: ${({ $isSelected }) => ($isSelected ? theme.colors.accentSoft : 'transparent')};
  color: ${theme.colors.text};
  font: inherit;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease;

  &:hover {
    background: ${({ $isSelected }) => ($isSelected ? theme.colors.accentSoft : theme.colors.surfaceHover)};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const ItemTop = styled.span`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  min-width: 0;
`;

export const Title = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
`;

export const Meta = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;
