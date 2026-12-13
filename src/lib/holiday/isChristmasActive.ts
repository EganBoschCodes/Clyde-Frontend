import type { HolidayMode } from './holidayMode';

const DECEMBER = 11;

export function isChristmasActive(mode: HolidayMode, now: Date): boolean {
  switch (mode) {
    case 'on':
      return true;
    case 'off':
      return false;
    case 'auto':
      return now.getMonth() === DECEMBER;
    default: {
      const _exhaustive: never = mode;
      throw new Error(`Unhandled holiday mode: ${String(_exhaustive)}`);
    }
  }
}
