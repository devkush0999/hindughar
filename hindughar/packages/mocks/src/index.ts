import {mockAccount} from './account';
export {demoMobile,demoOtp} from './account';
import type { Temple } from '@hg/types';
import { failure, sortedSaves, type Delivery, isEventReport, leads, resolveSave, type Lead, type Transport } from '@hg/api-client';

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
export const pilotArea = {district:{id:districtId,name:'अयोध्या'}};
export const pilotClock = Date.parse('2027-01-15T14:00:00+05:30');
const uid = (n:number) => '00000000-0000-4000-8000-' + String(n).padStart(12,'0');
const areas = ['सरयू घाट','पुराना चौक','फूल बाग','नया घाट'].map((name,i)=>({id:uid(i+3),name}));
function site(id:number,name:string,area:number,landmark:string,aliases:string): Temple & {aliases:string} {
  return {id:uid(id), name, districtId, localityId:areas[area]!.id, landmark, aliases,
    verified:true, timings:'सुबह 6:30 बजे · शाम 7:00 बजे', checkedAt:initial.confirmedAt};
}
const temples = [
  site(1,initial.templeName,0,'सरयू घाट · मुख्य सीढ़ियाँ','shri anand mandir sarayu ghat'),
  site(7,initial.templeName,1,'पुराना चौक · पीपल चौक','shri anand mandir purana chowk'),
  site(8,'हनुमान गढ़ी',1,'पुराना चौक · उत्तर द्वार','hanuman garhi purana chowk'),
  site(9,'कनक भवन',2,'फूल बाग · मंदिर मार्ग','kanak bhawan phool bagh'),
];
function publicTemple({aliases,...row}:typeof temples[number]):Temple { return row; }

function notice(id:number, index:number, title:string, day:string, time?:string): PublicEvent {
  const temple = temples[index]!;
  const publicId = 'A'+id;
  const {startsAt, ...base} = initial;
  return {...base, publicId, title, localDay:day, templeId:temple.id, templeName:temple.name,
    ...(time ? {startsAt:day+'T'+time+':00+05:30'} : {}),
    shareUrl:'https://hindughar.example.invalid/e/'+publicId};
}
const others: PublicEvent[] = [
  {...notice(101,2,'सुबह की आरती','2027-01-17','06:30'),category:'aarti'},
  notice(102,3,'सामूहिक कीर्तन','2027-01-19','18:00'),
  notice(103,1,'सुंदरकांड पाठ','2027-01-21'),
  {...notice(104,1,'सत्संग','2027-01-18','18:00'),state:'cancelled',version:2,reason:'कार्यक्रम रद्द हुआ'},
];

function page<T>(rows:T[],query?:Record<string,unknown>) {
  const start=Number(query?.cursor??0);
  const limit=Number(query?.limit??20);
  if(!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(limit)||limit<1)
    return {error:failure(422)};
  const end=start+limit;
  return {data:{items:rows.slice(start,end),...(end<rows.length?{nextCursor:String(end)}:{})}};
}

export function mockTransport(version = 2): Transport {
  const events = [...revisions.filter(row=>row.version===version), ...others];
  const suggestions = new Map<string,string>();
  let muted = false;
  const deliveries: Delivery[] = events.filter(e=>e.state!=='confirmed').map((e,i)=>({
    id:uid(700+i), kind:'change', publicId:e.publicId, revision:e.version, read:false,
  }));
  deliveries.push({id:uid(710),kind:'digest',read:true});
  const saves = new Map<string,Lead | undefined>();
  const cases = new Map<string,{identity:string;caseId:string}>();
  const account=mockAccount();
  return async request => {
    const {operation,path,query,body,signal,key}=request;
    if (signal.aborted) return {error:{status:0,code:'ABORTED'}};
    const authReply=account(request);
    if(authReply)return authReply;
    const scoped = temples.filter(t=>query?.districtId===districtId &&
      (!query.localityId || query.localityId===t.localityId));
    const term = String(query?.q ?? '').normalize().trim().toLowerCase().replace(/\s+/g,' ');
    switch (operation) {
      case 'getPreferences':
        return {data:{muted,pushAvailable:false}};
      case 'setMute':
        if (!key || !body || typeof body!=='object' || !('muted' in body) || typeof body.muted!=='boolean')
          return {error:failure(422)};
        muted = body.muted;
        return {data:{accepted:true}};
      case 'familyUpdates':
        return {data:{items:[{kind:'request',inviteId:uid(810)}]}};
      case 'listUpdates':
        return page(deliveries.map(item=>({...item})),query);
      case 'markRead': {
        const item=deliveries.find(row=>row.id===path?.deliveryId);
        if(!item)return {error:failure(404)};
        if(!key || !body || typeof body!=='object' || !('read' in body) || body.read!==true)
          return {error:failure(422)};
        item.read=true;
        return {data:{accepted:true}};
      }
      case 'listSaves': {
        const items = events.filter(e=>saves.has(e.publicId)).map(e=>
          resolveSave(e,pilotClock,saves.get(e.publicId)));
        return page(sortedSaves(items),query);
      }
      case 'removeSave':
      case 'setSave': {
        const event = events.find(e=>e.publicId===path?.publicId);
        if (!event) return {error:failure(404)};
        if (!key) return {error:failure(422)};
        if (operation==='removeSave') {
          saves.delete(event.publicId);
          return {data:{accepted:true}};
        }
        if (!body || typeof body!=='object') return {error:failure(422)};
        const choice = 'leadHours' in body ? body.leadHours : undefined;
        const lead = leads.find(n=>n===choice);
        if (choice!==lead) return {error:failure(422)};
        const row = resolveSave(event,pilotClock,lead);
        if (event.state==='cancelled' || lead!==row.leadHours) return {error:failure(409)};
        saves.set(event.publicId,lead);
        return {data:row};
      }
      case 'reportIssue': {
        if (!key || !isEventReport(body)) return {error:failure(422)};
        const identity = JSON.stringify([body.publicId,body.observedVersion,body.category,body.details]);
        const previous = cases.get(key);
        if (previous && previous.identity!==identity) return {error:failure(409)};
        const event = events.find(e=>e.publicId===body.publicId);
        if (!event) return {error:failure(404)};
        if (!previous && event.version!==body.observedVersion) return {error:failure(409)};
        const caseId = previous?.caseId ?? uid(cases.size+500);
        cases.set(key,{identity,caseId});
        return {data:{caseId,status:'received'}};
      }
      case 'suggestTemple': {
        if (!body || typeof body!=='object' || !('districtId' in body) || body.districtId!==districtId ||
          !('name' in body) || typeof body.name!=='string' || !body.name.trim() || body.name.length>100 ||
          !('locality' in body) || typeof body.locality!=='string' || !body.locality.trim() || body.locality.length>100)
          return {error:failure(422)};
        const identity = JSON.stringify([body.name.trim(),body.locality.trim()]);
        const caseId = suggestions.get(identity) ?? uid(suggestions.size+100);
        suggestions.set(identity,caseId);
        return {data:{caseId,status:'received'}};
      }
      case 'getEvent': {
        const event = events.find(e=>e.publicId===path?.publicId);
        return event ? {data:event} : {error:failure(404)};
      }
      case 'getTemple': {
        const temple = temples.find(t=>t.id===path?.templeId);
        return temple ? {data:publicTemple(temple)} : {error:failure(404)};
      }
      case 'listDistricts': {
        const match = !query?.cursor && 'अयोध्या ayodhya उत्तर प्रदेश uttar pradesh'.normalize().includes(term);
        return {data:{items:match ? [pilotArea.district] : []}};
      }
      case 'listLocalities':
        return path?.districtId === districtId ? {data:{items:query?.cursor ? [] : areas}} : {error:failure(404)};
      case 'listEvents': {
        const include = (key:string, value:string) => {
          const values = query?.[key];
          return !Array.isArray(values) || !values.length || values.includes(value);
        };
        const items = events.filter(event=>!query?.cursor && scoped.some(t=>t.id===event.templeId) &&
          (!query?.date || query.date===event.localDay) && include('templeIds',event.templeId) &&
          include('categories',event.category) && (!query?.upcoming || event.state!=='cancelled'));
        return {data:{items}};
      }
      case 'searchTemples': {
        const items = scoped.filter(t=>!query?.cursor &&
          [t.name,t.landmark,t.aliases].some(s=>s?.normalize().includes(term))).map(publicTemple);
        return {data:{items}};
      }
      default: return {error:failure(503)};
    }
  };
}
