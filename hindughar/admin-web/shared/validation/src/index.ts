import type { PublicEvent } from '@hg/types';

export const validId = (id: string) => /^[A-Za-z0-9_-]{1,80}$/.test(id);

function isCalendarDay(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const midnight = new Date(value + 'T00:00:00Z');
  return Number.isFinite(midnight.valueOf()) && midnight.toISOString().slice(0, 10) === value;
}

export function isPublicEvent(value: unknown): value is PublicEvent {
  if (!value || typeof value !== 'object') return false;
  const data = value as Record<string, unknown>;
  const required = ['publicId','templeId','templeName','title','venue','category',
    'source','localDay','confirmedAt','shareUrl'];
  return required.every(k => typeof data[k] === 'string' && data[k].trim().length > 0)
    && isCalendarDay(data.localDay)
    && typeof data.version === 'number' && Number.isSafeInteger(data.version) && data.version > 0
    && ['confirmed','changed','cancelled'].includes(String(data.state)) && typeof data.state === 'string'
    && (!('reason' in data) || typeof data.reason === 'string')
    && ['confirmedAt','startsAt','previousStart'].every(k =>
      !(k in data) || (typeof data[k] === 'string' && Number.isFinite(Date.parse(data[k]))));
}

export function revisionFilter(query: string) {
  const term = query.trim().toUpperCase();
  return {
    error: term && !validId(term) ? 'अंग्रेज़ी अक्षर, अंक, - या _ इस्तेमाल करें' : '',
    matches: (event: PublicEvent) => event.publicId.toUpperCase().includes(term),
  };
}
