import test from 'node:test';
import assert from 'node:assert/strict';
import { destination, linkQueue, parseLink, type Target } from '../apps/mobile/src/navigation/policy';

test('both web brands and the development scheme map to the same public event', () => {
  for (const base of ['https://hindughar.com/', 'https://ayodhyawale.com/', 'hindughar-dev://', 'hindughar-dev:///']) {
    assert.deepEqual(parseLink(base+'e/A100?role=admin#anything'), {screen:'Event',publicId:'A100'});
    assert.deepEqual(parseLink(base+'d/ayodhya'), {screen:'Home'});
  }
});

test('refuse arbitrary origins and do not navigate to privileged or malformed paths', () => {
  for (const url of ['http://hindughar.com/', 'https://hindughar.com.evil.invalid/e/1',
    'https://hindughar.com@invalid.test/', 'https://staff.hindughar.com/', 'file:///invite']) {
    assert.equal(parseLink(url), null);
  }
  for (const path of ['e/', 'e/../admin', 'e/%2F', 'e/'+ 'a'.repeat(81), 'committee','staff','account']) {
    assert.deepEqual(parseLink('https://hindughar.com/'+path), {screen:'Unavailable'});
  }
});

test('invite fragments never become navigation params or bypass the neutral gate', () => {
  const suffix = 'invite#'+'x'.repeat(32);
  assert.deepEqual(parseLink('https://hindughar.com/'+suffix), {screen:'Invite'});
  for (const url of ['https://ayodhyawale.com/'+suffix, 'hindughar-dev://'+suffix,
    'https://hindughar.com/invite', 'https://hindughar.com/invite?secret=invalid']) {
    assert.deepEqual(parseLink(url), {screen:'Unavailable'});
  }
});

test('queue handles cold start and discards stale initial URL after a warm link', () => {
  const opened: Target[] = [];
  const queue = linkQueue(target => opened.push(target));
  queue.receive('hindughar-dev://e/old', true);
  queue.receive('hindughar-dev://e/latest');
  queue.receive('hindughar-dev://e/stale', true);
  assert.deepEqual(opened, []);
  queue.ready();
  queue.ready();
  queue.receive('https://ayodhyawale.com');
  assert.deepEqual(opened, [{screen:'Event',publicId:'latest'}, {screen:'Home'}]);
});

test('protected destinations require sign-in and re-evaluate committee status', () => {
  for (const area of ['Family','Committee','Account','GuestRequest'] as const) {
    assert.equal(destination(area,{kind:'guest'}), 'SignIn');
    if (area !== 'Committee') assert.equal(destination(area,{kind:'member',committee:'none'}), area);
  }
  const expected = {active:'Committee', pending:'Pending', none:'Apply', frozen:'Denied'};
  for (const committee of ['active','pending','none','frozen'] as const) {
    assert.equal(destination('Committee',{kind:'member',committee}),expected[committee]);
  }
});
