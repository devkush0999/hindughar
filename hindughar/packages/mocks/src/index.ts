import type { PublicEvent } from '@hg/types';

const initial: PublicEvent = {
  publicId: 'A100', templeId: '00000000-0000-4000-8000-000000000001',
  templeName: 'श्री आनंद मंदिर', title: 'भजन संध्या', venue: 'मुख्य प्रांगण',
  version: 1, state: 'confirmed', category: 'music', localDay: '2027-01-16',
  startsAt: '2027-01-16T18:00:00+05:30', source: 'मंदिर समिति',
  confirmedAt: '2027-01-15T10:00:00+05:30', shareUrl: 'https://hindughar.example.invalid/e/A100'
};
const changed: PublicEvent = {
  ...initial, version: 2, state: 'changed', startsAt: '2027-01-16T17:00:00+05:30',
  previousStart: '2027-01-16T18:00:00+05:30', reason: 'समिति ने समय बदला है',
  confirmedAt: '2027-01-15T14:00:00+05:30'
};
export const revisions: readonly PublicEvent[] = [
  initial, changed,
  {...changed, state: 'cancelled', version: 3, reason: 'बारिश के कारण कार्यक्रम रद्द हुआ',
    confirmedAt: '2027-01-15T16:00:00+05:30'}
];
export function sampleTransport(version: number) {
  return async (id: string): Promise<unknown> =>
    revisions.find(event => event.publicId === id && event.version === version);
}
