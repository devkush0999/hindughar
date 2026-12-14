import type { Result } from '@hg/types';
import { validId } from '@hg/validation';

export function indianMobile(value: string) {
  const digits = value.trim().replace(/[\s-]/g, '').replace(/^\+91/, '');
  return /^[6-9]\d{9}$/.test(digits) ? '+91' + digits : null;
}
export const validOtp = (code: string) => /^\d{6}$/.test(code);
export const maskedMobile = (phone: string) => '+91 •••••• ' + phone.slice(-4);
const date = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value));

export function isChallenge(value: unknown): value is Result<'requestOtp'> {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<Result<'requestOtp'>>;
  return (
    typeof row.challengeId === 'string' &&
    validId(row.challengeId) &&
    date(row.expiresAt) &&
    typeof row.resendAfterSeconds === 'number' &&
    Number.isSafeInteger(row.resendAfterSeconds) &&
    row.resendAfterSeconds >= 0
  );
}
export type MobileSession = Required<Result<'verifyOtp'>>;
export function isMobileSession(value: unknown): value is MobileSession {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<MobileSession>;
  return (
    typeof row.accessToken === 'string' &&
    !!row.accessToken &&
    typeof row.refreshToken === 'string' &&
    !!row.refreshToken &&
    date(row.expiresAt)
  );
}
export function isProfile(value: unknown): value is Result<'getProfile'> {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<Result<'getProfile'>>;
  return (
    typeof row.id === 'string' &&
    validId(row.id) &&
    typeof row.maskedPhone === 'string' &&
    /^(?:\+91 )?[*•]{6} ?[0-9]{4}$/.test(row.maskedPhone) &&
    Array.isArray(row.roles) &&
    row.roles.every((role) => ['editor', 'publisher', 'owner', 'venue'].includes(role))
  );
}
