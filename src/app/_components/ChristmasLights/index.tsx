import * as S from './styles';

// Enough sockets to span a wide desktop; the strand clips the overflow
const BULB_COUNT = 64;

const BULB_IDS: readonly number[] = Array.from({ length: BULB_COUNT }, (_, id) => id);

export default function ChristmasLights() {
  const renderSocket = (id: number) => (
    <S.Socket key={id}>
      <S.Bulb />
    </S.Socket>
  );

  return <S.Strand aria-hidden="true">{BULB_IDS.map(renderSocket)}</S.Strand>;
}
