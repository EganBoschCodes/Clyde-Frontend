import styled, { keyframes } from 'styled-components';

import { CHRISTMAS_SELECTOR } from '@/lib/holiday/holidayMode';
import { theme } from '@/styles/theme';

const SOCKET_SPACING = '44px';
const STRAND_HEIGHT = '28px';
const WIRE_SAG = '14px';

const twinkle = keyframes`
  0%, 100% { opacity: 1; box-shadow: 0 0 7px 1px currentColor; }
  50% { opacity: 0.45; box-shadow: 0 0 2px 0 currentColor; }
`;

export const Strand = styled.div`
  display: none;
  justify-content: center;
  height: ${STRAND_HEIGHT};
  overflow: hidden;
  pointer-events: none;

  ${CHRISTMAS_SELECTOR} & {
    display: flex;
  }
`;

// Each socket draws one sagging span of wire with a bulb hanging at its low point
export const Socket = styled.span`
  position: relative;
  flex: none;
  width: ${SOCKET_SPACING};
  height: 100%;

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: ${WIRE_SAG};
    border-bottom: 1.5px solid ${theme.colors.borderStrong};
    border-radius: 0 0 50% 50%;
  }

  &:nth-child(4n + 1) {
    color: ${theme.colors.festiveRed};
  }

  &:nth-child(4n + 2) {
    color: ${theme.colors.festiveGold};
  }

  &:nth-child(4n + 3) {
    color: ${theme.colors.festiveGreen};
  }

  &:nth-child(4n) {
    color: ${theme.colors.snow};
  }
`;

export const Bulb = styled.span`
  position: absolute;
  top: calc(${WIRE_SAG} + 1px);
  left: 50%;
  width: 7px;
  height: 10px;
  transform: translateX(-50%);
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  background: currentColor;
  box-shadow: 0 0 7px 1px currentColor;
  animation: ${twinkle} 2.6s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: 50%;
    width: 4px;
    height: 3px;
    transform: translateX(-50%);
    border-radius: 1px;
    background: ${theme.colors.borderStrong};
  }

  ${Socket}:nth-child(5n + 1) & {
    animation-delay: -0.4s;
    animation-duration: 3.1s;
  }

  ${Socket}:nth-child(5n + 2) & {
    animation-delay: -1.7s;
  }

  ${Socket}:nth-child(5n + 3) & {
    animation-delay: -0.9s;
    animation-duration: 2.2s;
  }

  ${Socket}:nth-child(5n + 4) & {
    animation-delay: -2.3s;
    animation-duration: 3.4s;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
