import styled from 'styled-components';

import { theme } from '@/styles/theme';

const TILE_PX = 120;
const SINGLE_MAX_W = '280px';
const SINGLE_MAX_H = '220px';

export const Grid = styled.div<{ $isSingle: boolean }>`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${theme.spacing.xs};
  max-width: ${({ $isSingle }) => ($isSingle ? SINGLE_MAX_W : `${TILE_PX * 3 + 8}px`)};

  & > a {
    width: ${({ $isSingle }) => ($isSingle ? 'auto' : `${TILE_PX}px`)};
    height: ${({ $isSingle }) => ($isSingle ? 'auto' : `${TILE_PX}px`)};
  }

  & img {
    max-height: ${({ $isSingle }) => ($isSingle ? SINGLE_MAX_H : 'none')};
  }
`;

export const Link = styled.a`
  display: block;
  border-radius: ${theme.radius.lg};
  border: 1px solid ${theme.colors.borderSubtle};
  background: ${theme.colors.surfaceTrack};
  overflow: hidden;
  transition: transform 120ms ease;

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.accentText};
    outline-offset: 2px;
  }
`;

export const Image = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
