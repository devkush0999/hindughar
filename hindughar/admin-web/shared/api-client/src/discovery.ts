import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PublicEvent, Temple } from '@hg/types';

export type Place = { id: string; name: string };
export type Area = { district: Place; locality?: Place };
export type FollowMode = 'silent' | 'changes' | 'digest';
type Discovery = {
  area: Area | null;
  follows: Record<string, { temple: Temple; mode: FollowMode }>;
  recent: string[];
};
const initialState: Discovery = { area: null, follows: {}, recent: [] };

export const discovery = createSlice({
  name: 'discovery',
  initialState,
  reducers: {
    selectArea(state, action: PayloadAction<Area>) {
      state.area = action.payload;
    },
    follow(state, action: PayloadAction<{ temple: Temple; mode: FollowMode }>) {
      state.follows[action.payload.temple.id] = action.payload;
    },
    unfollow(state, action: PayloadAction<string>) {
      delete state.follows[action.payload];
    },
    remember(state, action: PayloadAction<string>) {
      const term = action.payload.trim();
      if (term)
        state.recent = [
          term,
          ...state.recent.filter((t) => t.toLowerCase() !== term.toLowerCase()),
        ].slice(0, 5);
    },
    forget(state, action: PayloadAction<string>) {
      state.recent = state.recent.filter((t) => t !== action.payload);
    },
  },
});

export function areaQuery({ district, locality }: Area) {
  return { districtId: district.id, ...(locality ? { localityId: locality.id } : {}) };
}

export function programmeFeed(items: readonly PublicEvent[], now: number) {
  const latest = new Map<string, PublicEvent>();
  for (const row of items) {
    if ((latest.get(row.publicId)?.version ?? 0) < row.version) latest.set(row.publicId, row);
  }
  const upcoming: PublicEvent[] = [],
    pending: PublicEvent[] = [],
    cancelled: PublicEvent[] = [];
  for (const row of latest.values()) {
    if (row.state === 'cancelled') cancelled.push(row);
    else if (row.startsAt) {
      if (Date.parse(row.startsAt) > now) upcoming.push(row);
    } else if (Date.parse(row.localDay + 'T23:59:59.999+05:30') >= now) pending.push(row);
  }
  upcoming.sort(
    (a, b) => Date.parse(a.startsAt!) - Date.parse(b.startsAt!) || a.publicId.localeCompare(b.publicId),
  );
  pending.sort((a, b) => a.localDay.localeCompare(b.localDay));
  cancelled.sort((a, b) => Date.parse(b.confirmedAt) - Date.parse(a.confirmedAt));
  return { upcoming, pending, cancelled };
}
