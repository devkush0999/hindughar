import type { Temple } from '@hg/types';
import { failure, type Transport } from '@hg/api-client';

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

export const districtId = '00000000-0000-4000-8000-000000000002';
const temple: Temple = {
  id:initial.templeId, name:initial.templeName, districtId,
  localityId:'00000000-0000-4000-8000-000000000003', verified:true,
  landmark:'सरयू घाट',
};

// A deterministic transport works without browser service workers on native.
export function mockTransport(version = 2): Transport {
  return async ({operation, path, query, signal}) => {
    if (signal.aborted) return {error:{status:0,code:'ABORTED'}};
    const event = revisions.find(row => row.version === version);
    const inScope = query?.districtId === districtId &&
      (!query.localityId || query.localityId === temple.localityId);
    switch (operation) {
      case 'getEvent':
        return event && path?.publicId === event.publicId ? {data:event} : {error:failure(404)};
      case 'getTemple':
        return path?.templeId === temple.id ? {data:temple} : {error:failure(404)};
      case 'listDistricts': {
        const q = String(query?.q ?? '').trim().toLowerCase();
        const match = !query?.cursor && 'अयोध्या ayodhya'.includes(q);
        return {data:{items:match ? [{id:districtId,name:'अयोध्या'}] : []}};
      }
      case 'listLocalities':
        return path?.districtId === districtId ? {data:{items:query?.cursor ? [] : [{id:temple.localityId,name:'सरयू घाट'}]}} : {error:failure(404)};
      case 'listEvents': {
        const include = (key:string, value:string) => {
          const values = query?.[key];
          return !Array.isArray(values) || !values.length || values.includes(value);
        };
        const match = event && inScope && !query?.cursor && (!query?.date || query.date === event.localDay) &&
          include('templeIds',temple.id) && include('categories',event.category) &&
          (!query?.upcoming || event.state !== 'cancelled');
        return {data:{items:match ? [event] : []}};
      }
      case 'searchTemples': {
        const term = String(query?.q ?? '').trim().toLowerCase();
        const match = inScope && !query?.cursor && (temple.name + ' shri anand mandir').includes(term);
        return {data:{items:match ? [temple] : []}};
      }
      default: return {error:failure(503)};
    }
  };
}
