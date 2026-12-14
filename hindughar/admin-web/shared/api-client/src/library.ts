import type { Result } from '@hg/types';
import { validId } from '@hg/validation';
import { isSave, type SavedEvent } from './events';

export type Delivery = Result<'listUpdates'>['items'][number];
export function isDelivery(v: unknown): v is Delivery {
  if (!v || typeof v !== 'object') return false;
  const row = v as Partial<Delivery>;
  return (
    typeof row.id === 'string' &&
    validId(row.id) &&
    typeof row.read === 'boolean' &&
    (row.kind === 'change' || row.kind === 'digest' || row.kind === 'reminder') &&
    (row.publicId === undefined
      ? row.kind === 'digest'
      : typeof row.publicId === 'string' && validId(row.publicId)) &&
    (row.revision === undefined || (Number.isSafeInteger(row.revision) && row.revision > 0))
  );
}
export function pageOf<T>(check: (item: unknown) => item is T) {
  return (v: unknown): v is { items: T[]; nextCursor?: string } =>
    !!v &&
    typeof v === 'object' &&
    'items' in v &&
    Array.isArray(v.items) &&
    v.items.every(check) &&
    (!('nextCursor' in v) || (typeof v.nextCursor === 'string' && v.nextCursor.length > 0));
}
export const savesPage = pageOf(isSave);
export const updatesPage = pageOf(isDelivery);
export function sortedSaves(rows: readonly SavedEvent[]) {
  const time = (v: SavedEvent) => (v.triggerAt ? Date.parse(v.triggerAt) : Infinity);
  return [...rows].sort((a, b) => time(a) - time(b) || a.publicId.localeCompare(b.publicId));
}
export function indiaDay(now: number) {
  return new Date(now + 330 * 60000).toISOString().slice(0, 10);
}
export function daysFrom(day: string, count = 7) {
  const start = Date.parse(day + 'T00:00:00Z');
  return Array.from({ length: count }, (_, i) =>
    new Date(start + i * 86400000).toISOString().slice(0, 10),
  );
}
export async function readPages<T>(
  read: (cursor?: string) => Promise<{ items: T[]; nextCursor?: string }>,
  id: (item: T) => string,
) {
  const seen = new Set<string>();
  const rows = new Map<string, T>();
  let cursor: string | undefined;
  do {
    const page = await read(cursor);
    for (const row of page.items) rows.set(id(row), row);
    cursor = page.nextCursor;
    if (cursor) {
      if (seen.has(cursor) || seen.size >= 100) throw new Error('Invalid cursor chain');
      seen.add(cursor);
    }
  } while (cursor);
  return [...rows.values()];
}

// Installation data has a separate lifetime from public queries. A late refresh
// must never undo a successful write or replace a newer snapshot.
export function resource<T>(load: () => Promise<T>) {
  type State = { data?: T; status: 'idle' | 'loading' | 'ready' | 'error' };
  let state: State = { status: 'idle' };
  let version = 0;
  const listeners = new Set<() => void>();
  function emit(next: State) {
    state = next;
    listeners.forEach((fn) => fn());
  }
  return {
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
    snapshot: () => state,
    async refresh() {
      const token = ++version;
      emit({ ...state, status: 'loading' });
      try {
        const data = await load();
        if (token === version) emit({ data, status: 'ready' });
      } catch {
        if (token === version) emit({ ...state, status: 'error' });
      }
    },
    commit(data: T) {
      version++;
      emit({ data, status: 'ready' });
    },
  };
}
