import type { ReactNode } from 'react';

import AppNav from '../AppNav';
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
      <S.StatusBarBackdrop aria-hidden="true" />
      <AppNav />
      {children}
      <EventBanner />
      <ConnectionPill />
    </>
  );
}
