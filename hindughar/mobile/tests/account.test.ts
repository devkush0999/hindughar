import test from 'node:test';
import assert from 'node:assert/strict';
import { indianMobile, isProfile, validOtp, isMobileSession, isChallenge } from '@hg/api-client';
import { demoMobile, demoOtp } from '@hg/mocks';
import { mockAccount } from '../../admin-web/shared/mocks/src/account';

test('phone, OTP and masked account validation', () => {
  assert.equal(indianMobile('+91 98765-43210'), '+91' + demoMobile);
  assert.equal(indianMobile('1234567890'), null);
  assert.equal(validOtp('12345'), false);
  assert.equal(isProfile({ id: 'a', maskedPhone: demoMobile, roles: [] }), false);
  assert.equal(isProfile({ id: 'a', maskedPhone: '******3210', roles: [] }), true);
  assert.equal(isMobileSession({ expiresAt: '2027-01-01' }), false);
});

test('OTP expiry, gated profile, refresh rotation and verified deletion', () => {
  let now = Date.now();
  const account = mockAccount(() => now);
  const signal = new AbortController().signal;
  const call = (
    operation: Parameters<typeof account>[0]['operation'],
    body?: unknown,
    key = crypto.randomUUID(),
  ) => account({ operation, body, key, signal })!;
  const send = (purpose: 'login' | 'reauth') =>
    call('requestOtp', { phone: '+91' + demoMobile, purpose });
  assert.equal(call('getProfile').error?.status, 401);
  assert.equal(send('reauth').error?.status, 401);
  const expired = send('login').data;
  assert.ok(isChallenge(expired));
  assert.equal(send('login').error?.retryAfterSeconds, 30);
  now += 300000;
  assert.equal(
    call('verifyOtp', { challengeId: expired.challengeId, code: demoOtp }).error?.status,
    422,
  );
  const login = send('login').data;
  assert.ok(isChallenge(login));
  const body = { challengeId: login.challengeId, code: demoOtp };
  assert.equal(call('verifyOtp', { ...body, code: '000000' }).error?.status, 422);
  const key = crypto.randomUUID();
  const session = call('verifyOtp', body, key).data;
  assert.ok(isMobileSession(session));
  assert.deepEqual(call('verifyOtp', body, key).data, session);
  assert.equal(call('verifyOtp', body).error?.status, 422);
  assert.ok(isProfile(call('getProfile').data));
  assert.equal(call('requestDeletion', { confirm: true }).error?.status, 403);
  const fresh = send('reauth').data;
  assert.ok(isChallenge(fresh));
  const verified = call('verifyOtp', { challengeId: fresh.challengeId, code: demoOtp }).data;
  assert.ok(isMobileSession(verified));
  const receipt = call('requestDeletion', { confirm: true }).data;
  assert.ok(receipt);
  assert.deepEqual(call('requestDeletion', { confirm: true }).data, receipt);
  now += 300000;
  assert.equal(call('requestDeletion', { confirm: true }).error?.status, 403);
  assert.equal(call('refreshSession', { refreshToken: session.refreshToken }).error?.status, 401);
  assert.ok(isMobileSession(call('refreshSession', { refreshToken: verified.refreshToken }).data));
  assert.deepEqual(call('signOut').data, { accepted: true });
  assert.equal(call('getProfile').error?.status, 401);
  assert.equal(call('familyUpdates').error?.status, 401);
});
