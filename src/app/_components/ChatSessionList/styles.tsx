import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
  min-width: 0;
`;

export const Search = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const SearchIcon = styled.span`
  position: absolute;
  left: ${theme.spacing.md};
  display: grid;
  color: ${theme.colors.textFaint};
  pointer-events: none;
`;

// 16px text keeps iOS Safari from zooming on focus
export const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  min-height: ${theme.size.touchSm};
  padding: 0 ${theme.size.touchSm} 0 40px;
  border-radius: ${theme.radius.full};
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.base};
  appearance: none;

  &::-webkit-search-cancel-button {
    display: none;
  }

  &::placeholder {
    color: ${theme.colors.textFaint};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 0;
  width: ${theme.size.touchSm};
  height: ${theme.size.touchSm};
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: ${theme.radius.full};
  background: transparent;
  color: ${theme.colors.textMuted};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: -4px;
  }
`;

export const Group = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

export const GroupLabel = styled.h3`
  margin: 0;
  padding: 0 ${theme.spacing.md};
  font-size: ${theme.fontSize.xs};
  font-weight: ${theme.fontWeight.semibold};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${theme.colors.textFaint};
`;

export const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const Item = styled.button<{ $isSelected: boolean }>`
  width: 100%;
  min-height: ${theme.size.touch};
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 0;
  background: ${({ $isSelected }) => ($isSelected ? theme.colors.accentSoft : 'transparent')};
  box-shadow: ${({ $isSelected }) => ($isSelected ? `inset 2px 0 0 ${theme.colors.accentText}` : 'none')};
  color: ${({ $isSelected }) => ($isSelected ? theme.colors.text : theme.colors.textMuted)};
  font: inherit;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;

  &:hover {
    background: ${({ $isSelected }) => ($isSelected ? theme.colors.accentSoft : theme.colors.surfaceHover)};
    color: ${theme.colors.text};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Title = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.medium};
`;

export const Meta = styled.span`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  min-width: 0;
`;

export const Time = styled.span`
  font-size: ${theme.fontSize.xs};
  color: ${theme.colors.textFaint};
`;
