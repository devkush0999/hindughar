import test from 'node:test';
import assert from 'node:assert/strict';
import { eventLink, isSave, reportCheck, resolveSave } from '@hg/api-client';
import { mockTransport, pilotClock, revisions } from '@hg/mocks';
import { eventCopy } from '@hg/translations';
const event = revisions[1]!;
const signal = new AbortController().signal;
const path = { publicId: event.publicId };
const key = '00000000-0000-4000-8000-000000000501';

test('trigger follows corrected time, excludes elapsed choices and cancellation', () => {
  const row = resolveSave(event, pilotClock, 1);
  assert.equal(row.triggerAt, '2027-01-16T10:30:00.000Z');
  assert.equal(resolveSave(event, pilotClock, 24).triggerAt, '2027-01-15T11:30:00.000Z');
  assert.deepEqual(resolveSave(event, pilotClock, 48), path);
  assert.deepEqual(resolveSave(event, Date.parse(row.triggerAt!), 1), path);
  assert.deepEqual(resolveSave(revisions[2]!, pilotClock, 1), path);
  assert.ok(isSave(row));
  assert.ok(!isSave({ ...path, leadHours: 1 }));
});
test('save replaces reminder, quiet save survives, delete clears it', async () => {
  const send = mockTransport();
  const save = (body: object, id = 'A100') =>
    send({ operation: 'setSave', path: { publicId: id }, key: crypto.randomUUID(), body, signal });
  const list = async () => (await send({ operation: 'listSaves', signal })).data;
  await save({ leadHours: 1 });
  await save({ leadHours: 24 });
  assert.deepEqual(await list(), { items: [resolveSave(event, pilotClock, 24)] });
  assert.equal((await save({ leadHours: 48 })).error?.status, 409);
  assert.equal((await save({ leadHours: 1 }, 'A103')).error?.status, 409);
  assert.equal((await save({}, 'A104')).error?.status, 409);
  await save({});
  assert.deepEqual(await list(), { items: [path] });
  await send({ operation: 'removeSave', signal, path, key });
  assert.deepEqual(await list(), { items: [] });
});
test('only canonical links for the current id, no active cancellation time', () => {
  assert.equal(eventLink(event), event.shareUrl);
  assert.equal(eventLink({ ...event, shareUrl: event.shareUrl + '1' }), null);
  assert.equal(eventLink({ ...event, shareUrl: 'https://fake.example/e/A100' }), null);
  const copy = eventCopy(revisions[2]!);
  assert.equal(copy.previous, null);
  assert.equal(copy.message, revisions[2]!.reason);
});
test('Hindi and emoji limits, report retry, conflict and unchanged public record', async () => {
  assert.equal(reportCheck('  कि👨‍👧  ').count, 2);
  assert.ok(!reportCheck('कि'.repeat(180)).error);
  for (const value of [' ', 'कि'.repeat(181), '९८७६५ ४३२१०']) assert.ok(reportCheck(value).error);
  const send = mockTransport();
  const report = (details: string, observedVersion = 2) =>
    send({
      operation: 'reportIssue',
      key,
      signal,
      body: { ...path, category: 'time', details, observedVersion },
    });
  assert.equal((await report('समय', 1)).error?.status, 409);
  const first = await report('समय');
  assert.ok(first.data);
  assert.deepEqual(await report('समय'), first);
  assert.equal((await report('बदला')).error?.status, 409);
  assert.deepEqual((await send({ operation: 'getEvent', path, signal })).data, event);
});
