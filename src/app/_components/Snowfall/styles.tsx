import styled, { keyframes } from 'styled-components';

import { CHRISTMAS_SELECTOR } from '@/lib/holiday/holidayMode';
import { theme } from '@/styles/theme';

const fall = keyframes`
  0% { transform: translate3d(0, -10vh, 0); }
  50% { transform: translate3d(var(--sway), 50vh, 0); }
  100% { transform: translate3d(0, 110vh, 0); }
`;

export const Layer = styled.div`
  display: none;
  position: fixed;
  inset: 0;
  z-index: ${theme.zIndex.snow};
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(120% 60% at 50% -10%, rgba(63, 166, 106, 0.16), transparent 60%),
    radial-gradient(80% 40% at 100% 0%, rgba(224, 70, 78, 0.08), transparent 70%);

  ${CHRISTMAS_SELECTOR} & {
    display: block;
  }

  @media (prefers-reduced-motion: reduce) {
    & > * {
      display: none;
    }
  }
`;

interface FlakeProps {
  $left: number;
  $size: number;
  $duration: number;
  $delay: number;
  $sway: number;
  $opacity: number;
}

export const Flake = styled.span.attrs<FlakeProps>(({ $left, $size, $duration, $delay, $sway, $opacity }) => ({
  style: {
    left: `${$left}%`,
    width: `${$size}px`,
    height: `${$size}px`,
    opacity: $opacity,
    animationDuration: `${$duration}s`,
    animationDelay: `-${$delay}s`,
    ['--sway' as string]: `${$sway}px`,
  },
}))<FlakeProps>`
  position: absolute;
  top: 0;
  border-radius: ${theme.radius.full};
  background: ${theme.colors.snow};
  filter: blur(0.5px);
  animation-name: ${fall};
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
`;
