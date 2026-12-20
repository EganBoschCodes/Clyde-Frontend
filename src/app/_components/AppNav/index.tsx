'use client';

import { usePathname } from 'next/navigation';

import ChristmasLights from '../ChristmasLights';
import * as S from './styles';
import { TABS, type Tab } from './tabs';

function isTabActive(tab: Tab, pathname: string): boolean {
  if (tab.href === '/') return pathname === '/';
  return pathname === tab.href || pathname.startsWith(`${tab.href}/`);
}

export default function AppNav() {
  const pathname = usePathname();

  const renderTab = (tab: Tab) => {
    const isActive = isTabActive(tab, pathname);
    return (
      <S.TabLink
        key={tab.href}
        href={tab.href}
        $isActive={isActive}
        aria-current={isActive ? 'page' : undefined}
      >
        {tab.icon}
        <S.TabLabel>{tab.label}</S.TabLabel>
      </S.TabLink>
    );
  };

  return (
    <S.Bar aria-label="Primary">
      <S.Inner>
        <S.Brand>
          <S.BrandTree viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.5l1.1 2.2 2.4.3-1.8 1.6.5 2.4L12 7.8 9.8 9l.5-2.4L8.5 5l2.4-.3z" className="star" />
            <path d="M12 7.5l6.5 11H5.5z" className="tree" />
            <rect x="10.5" y="18.5" width="3" height="3" rx="0.5" className="trunk" />
            <circle cx="10" cy="13.5" r="1" className="bauble" />
            <circle cx="14.2" cy="15.8" r="1" className="bauble" />
          </S.BrandTree>
          The Bosch Residence
        </S.Brand>
        <S.Tabs>{TABS.map(renderTab)}</S.Tabs>
      </S.Inner>
      <S.Lights>
        <ChristmasLights />
      </S.Lights>
    </S.Bar>
  );
}
