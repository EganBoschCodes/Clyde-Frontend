import type { ReactNode } from 'react';

import AppNav from '../AppNav';
import ChristmasLights from '../ChristmasLights';
import ConnectionPill from '../ConnectionPill';
import EventBanner from '../EventBanner';
import Snowfall from '../Snowfall';
import * as S from './styles';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <>
      <Snowfall />
      <S.TopLights>
        <ChristmasLights />
      </S.TopLights>
      <S.StatusBarBackdrop aria-hidden="true" />
      <AppNav />
      {children}
      <EventBanner />
      <ConnectionPill />
    </>
  );
}
