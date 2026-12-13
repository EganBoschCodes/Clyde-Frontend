import styled from 'styled-components';

import { theme } from '@/styles/theme';

export const Group = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${theme.spacing.sm};
  max-width: 420px;
`;

export const Option = styled.label`
  position: relative;
  display: block;
`;

export const Radio = styled.input`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
`;

export const Face = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: ${theme.size.touch};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.textMuted};
  font-size: ${theme.fontSize.sm};
  font-weight: ${theme.fontWeight.semibold};
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;

  input:checked + & {
    border-color: ${theme.colors.text};
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.text};
  }

  input:active + & {
    background: ${theme.colors.surfaceHover};
  }

  input:focus-visible + & {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;
