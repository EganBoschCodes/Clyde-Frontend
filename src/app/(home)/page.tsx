import { fetchRooms, fetchRoutines } from '@/lib/clyde';
import { readHolidaySetting } from '@/lib/holiday/readHolidaySetting';
import { roomLabel } from '@/lib/rooms/roomLabel';
import { sortRooms } from '@/lib/rooms/sortRooms';

import Floorplan from '../_components/Floorplan';
import HolidayThemeSetting from '../_components/HolidayThemeSetting';
import HomeHeader from '../_components/HomeHeader';
import RoomCard from '../_components/RoomCard';
import PageShell from '../_components/shared/PageShell';
import { ErrorText, FaintText, Section, SectionHeading } from '../_components/shared/Section';
import * as S from './styles';

export default async function Home() {
  const [[rooms, roomsErr], [routinesData], holiday] = await Promise.all([
    fetchRooms(),
    fetchRoutines(),
    readHolidaySetting(),
  ]);
  const routines = routinesData?.routines ?? [];
  const holidaySetting = <HolidayThemeSetting initialMode={holiday.mode} initialIsActive={holiday.isActive} />;

  if (roomsErr) {
    return (
      <PageShell>
        <HomeHeader rooms={[]} />
        <ErrorText>Failed to load rooms: {roomsErr.message}</ErrorText>
        {holidaySetting}
      </PageShell>
    );
  }

  const sortedRooms = sortRooms(rooms.rooms);

  if (sortedRooms.length === 0) {
    return (
      <PageShell>
        <HomeHeader rooms={[]} />
        <FaintText>No rooms configured.</FaintText>
        {holidaySetting}
      </PageShell>
    );
  }

  const renderRoom = (room: (typeof sortedRooms)[number]) => (
    <RoomCard
      key={room.name}
      room={room.name}
      label={roomLabel(room)}
      lights={room.lights}
      routines={routines}
      activeRoutine={room.active_routine}
      activeEvent={room.active_event ?? null}
      dimFactor={room.dim_factor}
      pins={room.pins ?? {}}
    />
  );

  return (
    <PageShell isWide>
      <HomeHeader rooms={sortedRooms.map(r => r.name)} />
      <S.RoomGrid>{sortedRooms.map(renderRoom)}</S.RoomGrid>
      <Section>
        <SectionHeading>Floorplan</SectionHeading>
        <Floorplan rooms={sortedRooms.map(r => ({ name: r.name, lights: r.lights }))} />
      </Section>
      {holidaySetting}
    </PageShell>
  );
}
