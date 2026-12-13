import type { LoginBanner } from '@/lib/chat/loginBanner';

import * as S from './styles';

interface ChatLoginBannerProps {
  banner: LoginBanner;
}

export default function ChatLoginBanner({ banner }: ChatLoginBannerProps) {
  const isDanger = banner.tone === 'danger';
  return (
    <S.Banner $tone={banner.tone} role={isDanger ? 'alert' : 'status'}>
      {banner.message} Sign in again on the Pi (run <S.Code>claude</S.Code>){' '}
      {isDanger ? 'to turn chat back on.' : 'to keep chat working.'}
    </S.Banner>
  );
}
