import styled, { css, keyframes } from 'styled-components';

import type { AttachmentStatus } from '@/lib/chat/useChatAttachments';
import { theme } from '@/styles/theme';

const THUMB_PX = '64px';

const pulse = keyframes`
  50% {
    opacity: 0.5;
  }
`;

export const Tray = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.sm} 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
`;

export const Item = styled.div.attrs({ role: 'listitem' })<{ $status: AttachmentStatus }>`
  position: relative;
  flex-shrink: 0;
  width: ${THUMB_PX};
  height: ${THUMB_PX};
  border-radius: ${theme.radius.md};
  border: 1px solid
    ${({ $status }) => ($status === 'error' ? theme.colors.dangerBorder : theme.colors.borderStrong)};
  background: ${theme.colors.surfaceTrack};
  overflow: hidden;
`;

export const Thumb = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const Status = styled.span<{ $status: AttachmentStatus }>`
  position: absolute;
  inset: auto 0 0 0;
  padding: 2px 0;
  background: ${theme.colors.scrim};
  font-size: 10px;
  text-align: center;
  color: ${({ $status }) => ($status === 'error' ? theme.colors.dangerText : theme.colors.text)};

  ${({ $status }) =>
    $status === 'uploading' &&
    css`
      animation: ${pulse} 1.4s ease-in-out infinite;

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`;

// 24px visual circle in the corner; the padded hit area reaches 44px
export const Remove = styled.button`
  position: absolute;
  top: -10px;
  right: -10px;
  width: ${theme.size.touchSm};
  height: ${theme.size.touchSm};
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${theme.colors.text};
  cursor: pointer;
  touch-action: manipulation;

  & > svg {
    box-sizing: content-box;
    padding: 5px;
    border-radius: ${theme.radius.full};
    background: ${theme.colors.surfaceRaised};
    border: 1px solid ${theme.colors.borderStrong};
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible > svg {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;
