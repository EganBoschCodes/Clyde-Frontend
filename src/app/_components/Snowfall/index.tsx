import * as S from './styles';

const FLAKE_COUNT = 36;

interface FlakeSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
}

const HASH_RANGE = 1000;

// Integer hash so server and client render identical values (no float drift)
function spread(index: number, seed: number): number {
  let hash = Math.imul(index + 1, 2654435761) ^ Math.imul(seed, 1597334677);
  hash = Math.imul(hash ^ (hash >>> 15), 2246822519);
  hash ^= hash >>> 13;
  return ((hash >>> 0) % HASH_RANGE) / HASH_RANGE;
}

const FLAKES: readonly FlakeSpec[] = Array.from({ length: FLAKE_COUNT }, (_, id) => ({
  id,
  left: spread(id, 1) * 100,
  size: 2 + spread(id, 2) * 4,
  duration: 12 + spread(id, 3) * 14,
  delay: spread(id, 4) * 26,
  sway: (spread(id, 5) - 0.5) * 80,
  opacity: 0.35 + spread(id, 6) * 0.5,
}));

export default function Snowfall() {
  const renderFlake = (flake: FlakeSpec) => (
    <S.Flake
      key={flake.id}
      $left={flake.left}
      $size={flake.size}
      $duration={flake.duration}
      $delay={flake.delay}
      $sway={flake.sway}
      $opacity={flake.opacity}
    />
  );

  return <S.Layer aria-hidden="true">{FLAKES.map(renderFlake)}</S.Layer>;
}
