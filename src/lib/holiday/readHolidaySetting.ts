import { cookies } from 'next/headers';

import { DEFAULT_HOLIDAY_MODE, HOLIDAY_COOKIE, isHolidayMode, type HolidayMode } from './holidayMode';
import { isChristmasActive } from './isChristmasActive';

export interface HolidaySetting {
  mode: HolidayMode;
  isActive: boolean;
}

// Server only: resolves the saved mode against the Pi's local date
export async function readHolidaySetting(): Promise<HolidaySetting> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(HOLIDAY_COOKIE)?.value;
  const mode = isHolidayMode(raw) ? raw : DEFAULT_HOLIDAY_MODE;
  return { mode, isActive: isChristmasActive(mode, new Date()) };
}
