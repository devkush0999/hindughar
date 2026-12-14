import type { Body, PublicEvent, Result } from '@hg/types';
import { validId } from '@hg/validation';
import { countGraphemes } from 'unicode-segmenter/grapheme';

export type SavedEvent = Result<'setSave'>;
export type Lead = NonNullable<SavedEvent['leadHours']>;
export const leads = [1, 24, 48] as const;

export function resolveSave(event: PublicEvent, now: number, leadHours?: Lead): SavedEvent {
  const { publicId, startsAt, state } = event;
  if (!startsAt || state === 'cancelled' || !leadHours || !leads.includes(leadHours))
    return { publicId };
  const trigger = Date.parse(startsAt) - leadHours * 3600000;
  return trigger > now
    ? { publicId, leadHours, triggerAt: new Date(trigger).toISOString() }
    : { publicId };
}

export function isSave(value: unknown): value is SavedEvent {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<SavedEvent>;
  return (
    typeof row.publicId === 'string' &&
    validId(row.publicId) &&
    (row.leadHours === undefined
      ? row.triggerAt === undefined
      : leads.includes(row.leadHours) &&
        typeof row.triggerAt === 'string' &&
        Number.isFinite(Date.parse(row.triggerAt)))
  );
}

export function eventLink(event: PublicEvent) {
  return validId(event.publicId) &&
    ['hindughar.example.invalid', 'hindughar.com', 'ayodhyawale.com'].some(
      (host) => event.shareUrl === 'https://' + host + '/e/' + event.publicId,
    )
    ? event.shareUrl
    : null;
}

export function reportCheck(details: string) {
  const text = details.trim();
  const count = countGraphemes(text);
  const error =
    !count || count > 180
      ? '१ से १८० अक्षर लिखें'
      : /(?:\p{Nd}[\s().+\-]*){10}/u.test(text)
        ? 'फ़ोन नंबर हटाएँ'
        : '';
  return { text, count, error };
}

export function isEventReport(value: unknown): value is Body<'reportIssue'> {
  if (!value || typeof value !== 'object') return false;
  const row = value as Partial<Body<'reportIssue'>>;
  return (
    typeof row.publicId === 'string' &&
    validId(row.publicId) &&
    typeof row.observedVersion === 'number' &&
    Number.isSafeInteger(row.observedVersion) &&
    row.observedVersion > 0 &&
    typeof row.category === 'string' &&
    ['time', 'place', 'other'].includes(row.category) &&
    typeof row.details === 'string' &&
    !reportCheck(row.details).error
  );
}
