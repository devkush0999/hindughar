import test from 'node:test';
import assert from 'node:assert/strict';
import {
  daysFrom,
  indiaDay,
  resource,
  readPages,
  updatesPage,
  savesPage,
  sortedSaves,
  createClient,
} from '@hg/api-client';
import { mockTransport, districtId } from '@hg/mocks';

test('calendar uses IST midnight, leap days and month boundaries', () => {
  assert.equal(indiaDay(Date.parse('2027-01-15T18:30:00Z')), '2027-01-16');
  assert.deepEqual(daysFrom('2028-02-28', 3), ['2028-02-28', '2028-02-29', '2028-03-01']);
  assert.equal(daysFrom('2027-12-31')[1], '2028-01-01');
});
test('date, category and area intersect without hiding cancellations', async () => {
  const send = mockTransport();
  const query = { districtId, date: '2027-01-18', categories: ['music'] };
  const list = (q: typeof query & { localityId?: string }) =>
    send({ signal: new AbortController().signal, operation: 'listEvents', query: q });
  const result = await list(query);
  assert.match(JSON.stringify(result.data), /cancelled/);
  assert.deepEqual((await list({ ...query, categories: ['aarti'] })).data, { items: [] });
  assert.deepEqual((await list({ ...query, localityId: 'different' })).data, { items: [] });
});
test('updates paginate, mark read idempotently and remain scoped to an installation', async () => {
  const transport = mockTransport();
  const signal = new AbortController().signal;
  const load = async (send = transport) =>
    readPages(
      async (cursor) => {
        const res = await createClient(send)(
          'listUpdates',
          { query: { limit: 1, ...(cursor ? { cursor } : {}) } },
          updatesPage,
        );
        if (res.error) throw res.error;
        return res.data;
      },
      (row) => row.id,
    );
  const rows = await load();
  assert.equal(rows.length, 3);
  const path = { deliveryId: rows[0]!.id };
  const mark = {
    operation: 'markRead' as const,
    signal,
    key: crypto.randomUUID(),
    path,
    body: { read: true },
  };
  for (let i = 0; i < 2; i++) assert.deepEqual((await transport(mark)).data, { accepted: true });
  assert.equal((await load())[0]?.read, true);
  assert.equal((await load(mockTransport()))[0]?.read, false);
  assert.equal((await transport({ ...mark, path: { deliveryId: 'unknown' } })).error?.status, 404);
  assert.ok(!updatesPage({ items: [{ id: 'a', kind: 'change', read: false, publicId: '../' }] }));
  await transport({ signal, key: crypto.randomUUID(), operation: 'setMute', body: { muted: true } });
  assert.deepEqual((await transport({ signal, operation: 'getPreferences' })).data, {
    muted: true,
    pushAvailable: false,
  });
  assert.equal((await load()).length, 3);
});
test('saves sorted by trigger, quiet last, invalid pages rejected', async () => {
  const send = mockTransport();
  const signal = new AbortController().signal;
  for (const [publicId, body] of [
    ['A103', {}],
    ['A100', { leadHours: 1 }],
    ['A101', { leadHours: 24 }],
  ] as const)
    await send({ operation: 'setSave', signal, key: crypto.randomUUID(), path: { publicId }, body });
  const res = await createClient(send)('listSaves', { query: {} }, savesPage);
  assert.ok(res.data);
  assert.deepEqual(
    res.data.items.map((row) => row.publicId),
    ['A101', 'A100', 'A103'],
  );
  assert.deepEqual(sortedSaves([...res.data.items].reverse()), res.data.items);
  assert.ok(!savesPage({ items: [{ publicId: 'A', leadHours: 1 }] }));
  await assert.rejects(
    readPages(
      async () => ({ items: ['a'], nextCursor: 'again' }),
      (item) => item,
    ),
  );
});
test('late read cannot undo write, failed refresh keeps last good data', async () => {
  let finish!: (value: number) => void;
  let offline = false;
  const cache = resource(async () => {
    if (offline) throw new Error();
    return new Promise<number>((resolve) => {
      finish = resolve;
    });
  });
  const refresh = cache.refresh();
  cache.commit(2);
  finish(1);
  await refresh;
  assert.deepEqual(cache.snapshot(), { data: 2, status: 'ready' });
  offline = true;
  await cache.refresh();
  assert.deepEqual(cache.snapshot(), { data: 2, status: 'error' });
});
