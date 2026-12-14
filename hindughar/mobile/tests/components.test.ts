import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisions } from '@hg/mocks';
import { eventCopy, hindi } from '@hg/translations';
import { revisionFilter } from '@hg/validation';

test('a cancellation never presents a formerly active time', () => {
  const cancelled = eventCopy(revisions[2]!);
  assert.equal(cancelled.previous, null);
  assert.equal(cancelled.message, revisions[2]!.reason);
  assert.equal(eventCopy({...revisions[2]!, reason: ''}).message, hindi.cancelled);
});

test('revision labels use IST dates, including a move across midnight', () => {
  const copy = eventCopy({...revisions[1]!, previousStart: '2027-01-14T20:30:00Z'});
  assert.match(copy.date, /16/);
  assert.match(copy.previous!, /15 .*2:00/);
  assert.match(copy.message, /5:00/);
  const {startsAt, ...pending} = revisions[0]!;
  assert.equal(eventCopy(pending).message, hindi.unknown);
});

test('revision filter handles empty, malformed and unmatched IDs', () => {
  assert.equal(revisions.filter(revisionFilter('  ').matches).length, 3);
  assert.equal(revisions.filter(revisionFilter(' a10 ').matches).length, 3);
  assert.ok(revisionFilter('a/!').error);
  assert.equal(revisions.filter(revisionFilter('b').matches).length, 0);
});
