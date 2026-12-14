import { failure, indianMobile, maskedMobile, validOtp, type Request, type Reply } from '@hg/api-client';

export const demoMobile = '9876543210';
export const demoOtp = '246810';
export function mockAccount(now = Date.now) {
  let serial = 0;
  let challenge:
    | { id: string; purpose: 'login' | 'reauth'; expires: number; resend: number; attempts: number }
    | undefined;
  let session: { refreshToken: string; expires: number; reauthUntil: number } | undefined;
  let receipt: { caseId: string; status: 'received' } | undefined;
  let verified:
    { key: string; challengeId: string; code: string; data: ReturnType<typeof tokens> } | undefined;
  const access = () => session && session.expires > now();
  function tokens(reauthUntil = 0) {
    const number = ++serial;
    session = { refreshToken: 'demo-refresh-' + number, expires: now() + 900000, reauthUntil };
    return {
      accessToken: 'demo-access-' + number,
      refreshToken: session.refreshToken,
      expiresAt: new Date(session.expires).toISOString(),
    };
  }
  return (request: Request): Reply<unknown> | undefined => {
    const body = request.body as Record<string, unknown> | undefined;
    switch (request.operation) {
      case 'requestOtp': {
        const purpose = body?.purpose;
        if (
          !request.key ||
          typeof body?.phone !== 'string' ||
          indianMobile(body.phone) !== '+91' + demoMobile ||
          (purpose !== 'login' && purpose !== 'reauth')
        )
          return { error: failure(422) };
        if (purpose === 'reauth' && !access()) return { error: failure(401) };
        if (challenge && challenge.purpose === purpose && challenge.resend > now())
          return { error: failure(429, Math.ceil((challenge.resend - now()) / 1000)) };
        verified = undefined;
        challenge = {
          id: 'demo-challenge-' + ++serial,
          purpose,
          expires: now() + 300000,
          resend: now() + 30000,
          attempts: 0,
        };
        return {
          data: {
            challengeId: challenge.id,
            expiresAt: new Date(challenge.expires).toISOString(),
            resendAfterSeconds: 30,
          },
        };
      }
      case 'verifyOtp': {
        if (verified && request.key === verified.key) {
          return access() && body?.challengeId === verified.challengeId && body.code === verified.code
            ? { data: verified.data }
            : { error: failure(409) };
        }
        if (
          !request.key ||
          !challenge ||
          body?.challengeId !== challenge.id ||
          challenge.expires <= now()
        )
          return { error: failure(422) };
        if (challenge.attempts >= 5) return { error: failure(429) };
        if (typeof body.code !== 'string' || !validOtp(body.code) || body.code !== demoOtp) {
          challenge.attempts++;
          return { error: failure(422) };
        }
        const reauth = challenge.purpose === 'reauth';
        const challengeId = challenge.id;
        challenge = undefined;
        if (reauth && !access()) return { error: failure(401) };
        if (!reauth) receipt = undefined;
        const data = tokens(reauth ? now() + 300000 : 0);
        verified = { key: request.key, challengeId, code: body.code, data };
        return { data };
      }
      case 'refreshSession':
        if (
          !request.key ||
          !session ||
          body?.refreshToken !== session.refreshToken ||
          session.expires + 86400000 <= now()
        )
          return { error: failure(401) };
        verified = undefined;
        return { data: tokens(session.reauthUntil) };
      case 'getProfile':
        return access()
          ? {
              data: {
                id: '00000000-0000-4000-8000-000000000900',
                maskedPhone: maskedMobile(demoMobile),
                roles: [],
              },
            }
          : { error: failure(401) };
      case 'signOut':
        if (!request.key) return { error: failure(422) };
        session = undefined;
        verified = undefined;
        challenge = undefined;
        receipt = undefined;
        return { data: { accepted: true } };
      case 'requestDeletion':
        if (!access()) return { error: failure(401) };
        if (!session || session.reauthUntil <= now()) return { error: failure(403) };
        if (!request.key || body?.confirm !== true) return { error: failure(422) };
        receipt ??= { caseId: '00000000-0000-4000-8000-000000000901', status: 'received' };
        return { data: receipt };
      case 'familyUpdates':
        if (!access()) return { error: failure(401) };
        break;
    }
  };
}
