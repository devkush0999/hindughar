import test from 'node:test';
import assert from 'node:assert/strict';
import { areaQuery, createAppStore, discovery, programmeFeed, publicApi } from '@hg/api-client';
import { mockTransport, pilotClock, pilotArea, districtId, revisions } from '@hg/mocks';

test('latest cancellation takes precedence over stale cards and past triggers', () => {
  const { upcoming, cancelled } = programmeFeed([...revisions, revisions[0]!], pilotClock);
  assert.equal(upcoming.length, 0);
  assert.equal(cancelled.length, 1);
  assert.equal(programmeFeed([revisions[1]!], Date.parse(revisions[1]!.startsAt!)).upcoming.length, 0);
});

test('home order, cancelled and pending sections use separate records', async () => {
  const store = createAppStore(mockTransport());
  try {
    const data = await store.dispatch(publicApi.endpoints.listEvents.initiate({ districtId })).unwrap();
    const feed = programmeFeed([...data.items].reverse(), pilotClock);
    assert.deepEqual(
      feed.upcoming.map((e) => e.publicId),
      ['A100', 'A101', 'A102'],
    );
    assert.equal(feed.pending[0]?.publicId, 'A103');
    assert.equal(feed.cancelled[0]?.publicId, 'A104');
  } finally {
    store.dispatch(publicApi.util.resetApiState());
  }
});

test('namesakes, both scripts, empty locality, independent follow and removable history', async () => {
  const store = createAppStore(mockTransport());
  const { selectArea, follow, unfollow, remember, forget } = discovery.actions;
  const api = publicApi.endpoints;
  try {
    const search = (q: string) => store.dispatch(api.searchTemples.initiate({ districtId, q })).unwrap();
    const { items } = await search(' आनंद ');
    assert.equal(items.length, 2);
    assert.notEqual(items[0]?.localityId, items[1]?.localityId);
    assert.deepEqual((await search('ANAND')).items, items);
    const temple = items[0]!;
    store.dispatch(follow({ temple, mode: 'silent' }));
    const places = await store.dispatch(api.listLocalities.initiate({ districtId })).unwrap();
    for (const locality of places.items) {
      const area = { ...pilotArea, locality };
      store.dispatch(selectArea(area));
      const data = await store.dispatch(api.listEvents.initiate(areaQuery(area))).unwrap();
      if (locality.name === 'नया घाट') assert.equal(data.items.length, 0);
      if (locality.name === 'सरयू घाट')
        assert.deepEqual(
          data.items.map((x) => x.publicId),
          ['A100'],
        );
    }
    assert.equal(store.getState().discovery.follows[temple.id]?.mode, 'silent');
    store.dispatch(unfollow(temple.id));
    assert.deepEqual(store.getState().discovery.follows, {});
    for (const term of [' anand ', 'ANAND', 'आनंद']) store.dispatch(remember(term));
    assert.deepEqual(store.getState().discovery.recent, ['आनंद', 'ANAND']);
    store.dispatch(forget('आनंद'));
    assert.deepEqual(store.getState().discovery.recent, ['ANAND']);
  } finally {
    store.dispatch(publicApi.util.resetApiState());
  }
});

test('suggestion retries reuse a receipt and never publish a temple', async () => {
  const store = createAppStore(mockTransport());
  const api = publicApi.endpoints;
  const body = { name: 'Sample', locality: 'Chowk', districtId };
  try {
    const submit = () => store.dispatch(api.suggestTemple.initiate(body)).unwrap();
    const first = await submit();
    assert.equal(first.status, 'received');
    assert.deepEqual(await submit(), first);
    const bad = await store.dispatch(api.suggestTemple.initiate({ ...body, name: ' ' }));
    assert.deepEqual(bad.error, { status: 422, code: 'INVALID' });
    const result = await store
      .dispatch(api.searchTemples.initiate({ districtId, q: body.name }))
      .unwrap();
    assert.deepEqual(result.items, []);
  } finally {
    store.dispatch(publicApi.util.resetApiState());
  }
});
