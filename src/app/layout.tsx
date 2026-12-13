import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { HOLIDAY_ACTIVE_VALUE } from '@/lib/holiday/holidayMode';
import { readHolidaySetting } from '@/lib/holiday/readHolidaySetting';
import RealtimeProvider from '@/lib/realtime/RealtimeProvider';
import StyledRegistry from '@/lib/styledRegistry';

import AppShell from './_components/AppShell';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'The Bosch Residence',
  description: 'Clyde — Home Assistant control surface',
  appleWebApp: { capable: true, title: 'Bosch Home', statusBarStyle: 'black-translucent' },
};

// Must match --color-background in globals.css for each palette
const THEME_COLOR_NEUTRAL = '#050507';
const THEME_COLOR_CHRISTMAS = '#06100b';

export async function generateViewport(): Promise<Viewport> {
  const { isActive } = await readHolidaySetting();
  return {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    themeColor: isActive ? THEME_COLOR_CHRISTMAS : THEME_COLOR_NEUTRAL,
    colorScheme: 'dark',
  };
}

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const { isActive } = await readHolidaySetting();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-holiday={isActive ? HOLIDAY_ACTIVE_VALUE : undefined}
      suppressHydrationWarning
    >
      <body>
        <StyledRegistry>
          <RealtimeProvider>
            <AppShell>{children}</AppShell>
          </RealtimeProvider>
        </StyledRegistry>
      </body>
    </html>
  );
}
