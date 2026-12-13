import { HOLIDAY_ACTIVE_VALUE, HOLIDAY_ATTRIBUTE, HOLIDAY_COOKIE, type HolidayMode } from './holidayMode';
import { isChristmasActive } from './isChristmasActive';

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

// Client only: persists the mode for this device and applies it without a reload
export function saveHolidayMode(mode: HolidayMode): void {
  document.cookie = `${HOLIDAY_COOKIE}=${mode}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;

  const root = document.documentElement;
  if (isChristmasActive(mode, new Date())) {
    root.setAttribute(HOLIDAY_ATTRIBUTE, HOLIDAY_ACTIVE_VALUE);
    return;
  }
  root.removeAttribute(HOLIDAY_ATTRIBUTE);
}
