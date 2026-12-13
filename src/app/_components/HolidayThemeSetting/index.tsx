'use client';

import { useState, type ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';

import { HOLIDAY_MODES, isHolidayMode, type HolidayMode } from '@/lib/holiday/holidayMode';
import { isChristmasActive } from '@/lib/holiday/isChristmasActive';
import { saveHolidayMode } from '@/lib/holiday/saveHolidayMode';

import { MutedText, Section, SectionHeading } from '../shared/Section';
import * as S from './styles';

const MODE_LABELS: Record<HolidayMode, string> = {
  auto: 'Auto',
  on: 'On',
  off: 'Off',
};

interface HolidayThemeSettingProps {
  initialMode: HolidayMode;
  initialIsActive: boolean;
}

export default function HolidayThemeSetting({ initialMode, initialIsActive }: HolidayThemeSettingProps) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode);
  const [isActive, setIsActive] = useState(initialIsActive);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    if (!isHolidayMode(next)) return;
    saveHolidayMode(next);
    setMode(next);
    setIsActive(isChristmasActive(next, new Date()));
    router.refresh();
  };

  const renderOption = (option: HolidayMode) => (
    <S.Option key={option}>
      <S.Radio type="radio" name="christmas-theme" value={option} checked={option === mode} onChange={handleChange} />
      <S.Face>{MODE_LABELS[option]}</S.Face>
    </S.Option>
  );

  return (
    <Section aria-labelledby="christmas-theme-heading">
      <SectionHeading id="christmas-theme-heading">Christmas theme</SectionHeading>
      <S.Group role="radiogroup" aria-labelledby="christmas-theme-heading">
        {HOLIDAY_MODES.map(renderOption)}
      </S.Group>
      <MutedText>Auto turns it on for December. Currently {isActive ? 'on' : 'off'} on this device.</MutedText>
    </Section>
  );
}
