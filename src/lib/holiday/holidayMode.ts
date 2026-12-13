export const HOLIDAY_MODES = ['auto', 'on', 'off'] as const;

export type HolidayMode = (typeof HOLIDAY_MODES)[number];

export const HOLIDAY_COOKIE = 'christmas_theme';
export const HOLIDAY_ATTRIBUTE = 'data-holiday';
export const HOLIDAY_ACTIVE_VALUE = 'christmas';
export const DEFAULT_HOLIDAY_MODE: HolidayMode = 'auto';
export const CHRISTMAS_SELECTOR = `html[${HOLIDAY_ATTRIBUTE}='${HOLIDAY_ACTIVE_VALUE}']`;

export function isHolidayMode(value: unknown): value is HolidayMode {
  return typeof value === 'string' && (HOLIDAY_MODES as readonly string[]).includes(value);
}
