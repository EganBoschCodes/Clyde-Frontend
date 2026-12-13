import styled from 'styled-components';

import { theme } from '@/styles/theme';

import { Button } from '../shared/Control';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

export const Hint = styled.p`
  margin: 0;
  font-size: ${theme.fontSize.sm};
  line-height: 1.4;
  color: ${theme.colors.textMuted};
`;

export const Row = styled.div`
  display: flex;
  align-items: flex-end;
  gap: ${theme.spacing.sm};
`;

// 16px text keeps iOS Safari from zooming on focus
export const TextArea = styled.textarea`
  flex: 1;
  min-width: 0;
  min-height: ${theme.size.touch};
  max-height: 168px;
  padding: 13px ${theme.spacing.md};
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceRaised};
  color: ${theme.colors.text};
  font: inherit;
  font-size: ${theme.fontSize.base};
  line-height: 20px;
  resize: none;
  overflow-y: auto;

  &::placeholder {
    color: ${theme.colors.textFaint};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const ActionButton = styled(Button)`
  flex-shrink: 0;
  min-width: 88px;
`;
