import { useSyncExternalStore } from 'react';
import { randomUUID } from 'expo-crypto';
import { createClient, isSave, type SavedEvent, type Lead } from '@hg/api-client';
import { mockTransport } from '@hg/mocks';
import type { Result } from '@hg/types';

export const transport = mockTransport();
export const request = createClient(transport);

// One in-memory installation in the pilot. Keep device data out of public RTK queries.
let snapshot: readonly SavedEvent[] = [];
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function useSaves() {
  return useSyncExternalStore(subscribe, () => snapshot);
}
export async function updateSave(publicId: string, choice: Lead | 'quiet' | 'delete') {
  const input = { path: { publicId }, key: randomUUID() };
  const remaining = () => snapshot.filter((item) => item.publicId !== publicId);
  if (choice === 'delete') {
    const response = await request(
      'removeSave',
      input,
      (v): v is Result<'removeSave'> =>
        !!v && typeof v === 'object' && 'accepted' in v && v.accepted === true,
    );
    if (response.error) throw response.error;
    snapshot = remaining();
  } else {
    const leadHours = choice === 'quiet' ? undefined : choice;
    const response = await request(
      'setSave',
      { ...input, body: leadHours ? { leadHours } : {} },
      (v): v is SavedEvent => isSave(v) && v.publicId === publicId && v.leadHours === leadHours,
    );
    if (response.error) throw response.error;
    snapshot = [response.data, ...remaining()];
  }
  listeners.forEach((listener) => listener());
}
