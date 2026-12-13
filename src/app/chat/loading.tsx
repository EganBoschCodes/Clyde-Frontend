import LoadingShell from '../_components/shared/LoadingShell';
import { Skeleton } from '../_components/shared/Skeleton';

export default function ChatLoading() {
  return (
    <LoadingShell isWide>
      <Skeleton $height="52px" $radius="12px" />
      <Skeleton $height="48px" $radius="10px" />
      <Skeleton $height="96px" $radius="16px" />
      <Skeleton $height="44px" $radius="10px" />
      <Skeleton $height="72px" $radius="16px" />
    </LoadingShell>
  );
}
