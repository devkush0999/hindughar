import { useCallback, useSyncExternalStore } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { randomUUID } from 'expo-crypto';
import {
  createClient,
  isSave,
  resource,
  readPages,
  savesPage,
  updatesPage,
  sortedSaves,
  type SavedEvent,
  type Lead,
  type Reply,
} from '@hg/api-client';
import { mockTransport } from '@hg/mocks';
import type { Result } from '@hg/types';

export const transport = mockTransport();
export const request = createClient(transport);
function unwrap<T>(reply: Reply<T>): T {
  if (reply.error) throw reply.error;
  return reply.data;
}
function accepted(v: unknown): v is { accepted: true } {
  return !!v && typeof v === 'object' && 'accepted' in v && v.accepted === true;
}
export const saves = resource(async () =>
  sortedSaves(
    await readPages(
      async (cursor) =>
        unwrap(await request('listSaves', { query: cursor ? { cursor } : {} }, savesPage)),
      (item) => item.publicId,
    ),
  ),
);
export const inbox = resource(() =>
  readPages(
    async (cursor) =>
      unwrap(await request('listUpdates', { query: cursor ? { cursor } : {} }, updatesPage)),
    (item) => item.id,
  ),
);
export const preferences = resource(async () =>
  unwrap(
    await request(
      'getPreferences',
      {},
      (v): v is Result<'getPreferences'> =>
        !!v &&
        typeof v === 'object' &&
        'muted' in v &&
        typeof v.muted === 'boolean' &&
        'pushAvailable' in v &&
        typeof v.pushAvailable === 'boolean',
    ),
  ),
);

export function useDeviceData<T>(source: ReturnType<typeof resource<T>>) {
  useFocusEffect(
    useCallback(() => {
      void source.refresh();
    }, [source]),
  );
  return useSyncExternalStore(source.subscribe, source.snapshot);
}
export function useSaves() {
  return useDeviceData(saves).data ?? [];
}
export async function updateSave(publicId: string, choice: Lead | 'quiet' | 'delete') {
  const input = { path: { publicId }, key: randomUUID() };
  const remaining = () => (saves.snapshot().data ?? []).filter((item) => item.publicId !== publicId);
  if (choice === 'delete') {
    unwrap(await request('removeSave', input, accepted));
    saves.commit(remaining());
  } else {
    const leadHours = choice === 'quiet' ? undefined : choice;
    const row = unwrap(
      await request(
        'setSave',
        { ...input, body: leadHours ? { leadHours } : {} },
        (v): v is SavedEvent => isSave(v) && v.publicId === publicId && v.leadHours === leadHours,
      ),
    );
    saves.commit(sortedSaves([row, ...remaining()]));
  }
}
export async function markRead(deliveryId: string) {
  unwrap(
    await request(
      'markRead',
      { key: randomUUID(), path: { deliveryId }, body: { read: true } },
      accepted,
    ),
  );
  inbox.commit(
    (inbox.snapshot().data ?? []).map((row) => (row.id === deliveryId ? { ...row, read: true } : row)),
  );
}
export async function setMute(muted: boolean) {
  unwrap(await request('setMute', { key: randomUUID(), body: { muted } }, accepted));
  const current = preferences.snapshot().data;
  if (current) preferences.commit({ ...current, muted });
}
