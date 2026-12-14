import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPublicClient } from '@hg/api-client';
import { revisions, sampleTransport } from '@hg/mocks';
import { formatTime } from '@hg/translations';

test('same ID and link, latest state per revision', async () => {
  const events = await Promise.all([1,2,3].map(v => createPublicClient(sampleTransport(v)).getEvent('A100')));
  assert.deepEqual(events.map(e => e.state), ['confirmed','changed','cancelled']);
  assert.equal(new Set(events.map(e => e.shareUrl)).size, 1);
  assert.match(formatTime('2027-01-16T11:30:00Z'), /5:00/);
});

test('reject bad paths before transport', async () => {
  const client = createPublicClient(async () => assert.fail('unexpected read'));
  await assert.rejects(client.getEvent('../A100'), /INVALID_ID/);
});

test('reject mismatched, absent or malformed responses', async () => {
  for (const value of [null, {}, {...revisions[0], publicId:'A101'}, {...revisions[0], startsAt:'bad'},
    {...revisions[0], localDay:'not-a-date'}, {...revisions[0], localDay:'2027-02-29'}]) {
    await assert.rejects(createPublicClient(async () => value).getEvent('A100'), /INVALID_EVENT/);
  }
});
