import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createClient, httpTransport, createAppStore, publicApi, sessionActions,
  type HttpOptions, type Request} from '@hg/api-client';
import {mockTransport, districtId} from '@hg/mocks';
import {isPublicEvent} from '@hg/validation';

const opts: HttpOptions = {
  publicOrigin:'https://consumer.example.invalid',staffOrigin:'https://staff.example.invalid',
  credentials: scope => scope === 'consumer' ?
    {bearer:'consumer',invite:'opaque',installation:'device'} : {browserSession:true,csrf:'csrf'},
};
const key = '00000000-0000-4000-8000-000000000004';
const signal = new AbortController().signal;

test('public client checks payload, cache deduplicates concurrent reads and rejects stale versions', async () => {
  let count = 0;
  let version = 2;
  const store = createAppStore(req => {
    count++;
    return mockTransport(version)(req);
  });
  try {
    const get = () => store.dispatch(publicApi.endpoints.getEvent.initiate('A100'));
    const [a,b] = await Promise.all([get(), get()]);
    assert.equal(count,1);
    assert.equal(a.data?.version,b.data?.version);
    version = 1;
    await store.dispatch(publicApi.endpoints.getEvent.initiate('A100',{forceRefetch:true}));
    assert.equal(publicApi.endpoints.getEvent.select('A100')(store.getState()).data?.version,2);
    version = 3;
    store.dispatch(publicApi.util.invalidateTags([{type:'Event',id:'A100'}]));
    await Promise.all(store.dispatch(publicApi.util.getRunningQueriesThunk()));
    assert.equal(publicApi.endpoints.getEvent.select('A100')(store.getState()).data?.state,'cancelled');
    store.dispatch(sessionActions.changed({kind:'member',committee:'active'}));
    store.dispatch(sessionActions.ended());
    assert.deepEqual(store.getState().session,{kind:'guest'});
  } finally { store.dispatch(publicApi.util.resetApiState()); }
});

test('typed client fails closed for missing or malformed responses', async () => {
  const args = {path:{publicId:'A100'}};
  assert.equal((await createClient(mockTransport())('getEvent',args,isPublicEvent)).data?.version,2);
  assert.equal((await createClient(async()=>({data:{}}))('getEvent',args,isPublicEvent)).error?.code,'INVALID_RESPONSE');
  const store = createAppStore(mockTransport());
  try {
    const result = await store.dispatch(publicApi.endpoints.getEvent.initiate('missing'));
    assert.deepEqual(result.error,{status:404,code:'MISSING'});
    const list = await store.dispatch(publicApi.endpoints.searchTemples.initiate({districtId,q:'anand'})).unwrap();
    assert.equal(list.items.length,2);
    const filtered = await store.dispatch(publicApi.endpoints.listEvents.initiate({districtId,categories:['other']})).unwrap();
    assert.deepEqual(filtered.items,[]);
  } finally { store.dispatch(publicApi.util.resetApiState()); }
});

test('separate auth domains, repeated query keys, and write identity', async () => {
  const calls: {url:string; headers:Record<string,string>; cookies:unknown}[] = [];
  const send = httpTransport({...opts,send:async (url,init) => {
    calls.push({url:String(url),headers:init?.headers as Record<string,string>,cookies:init?.credentials});
    return Response.json({});
  }});
  const requests: Request[] = [
    {operation:'listEvents',query:{categories:['bhajan','aarti']},signal},
    {operation:'getProfile',signal}, {operation:'listSaves',signal},
    {operation:'guestStatus',signal}, {operation:'staffLogout',key,signal},
  ];
  for (const req of requests) await send(req);
  assert.equal(calls[0]?.url,opts.publicOrigin+'/api/v1/public/events?categories=bhajan&categories=aarti');
  assert.deepEqual(calls[0]?.headers,{Accept:'application/json'});
  assert.equal(calls[0]?.cookies,'omit');
  assert.equal(calls[1]?.headers.Authorization,'Bearer consumer');
  assert.equal(calls[2]?.headers['X-Installation-Key'],'device');
  assert.equal(calls[2]?.headers.Authorization,undefined);
  assert.equal(calls[3]?.headers['X-Invite-Handle'],'opaque');
  assert.equal(calls[4]?.cookies,'include');
  assert.equal(calls[4]?.headers.Authorization,undefined);
  assert.equal(calls[4]?.headers['X-CSRF-Token'],'csrf');
  assert.equal(calls[4]?.headers['Idempotency-Key'],key);
  assert.ok(calls[4]?.url.startsWith(opts.staffOrigin+'/'));
});

test('missing credentials, CSRF and malformed IDs stop before dispatch', async () => {
  const send = httpTransport({...opts, credentials:() => ({}),send:async()=>assert.fail('network call')});
  assert.equal((await send({operation:'getProfile',signal})).error?.status,401);
  assert.equal((await send({operation:'staffLogin',key,signal})).error?.status,403);
  assert.equal((await send({operation:'getEvent',path:{publicId:'../x'},signal})).error?.status,422);
  assert.equal((await send({operation:'reportIssue',signal})).error?.status,422);
  assert.throws(()=>httpTransport({...opts,staffOrigin:opts.publicOrigin}));
});

test('401 ends matching session once, no replay or raw server text in state', async () => {
  let calls = 0;
  const scopes:string[] = [];
  const send = httpTransport({...opts,expired:scope=>scopes.push(scope),send:async()=>{
    calls++;
    return new Response('sensitive text',{status:401});
  }});
  const response = await send({operation:'signOut',key,signal});
  assert.deepEqual(response.error,{code:'AUTH',status:401});
  assert.deepEqual(scopes,['consumer']);
  assert.equal(calls,1);
});

test('throttle delay, cancellation and timeout use stable client errors', async () => {
  const send = httpTransport({...opts,send:async()=>new Response('',{status:429,headers:{'Retry-After':'60'}})});
  const req = {operation:'listDistricts',signal} as const;
  assert.equal((await send(req)).error?.retryAfterSeconds,60);
  assert.equal((await send({...req,signal:AbortSignal.abort()})).error?.code,'ABORTED');
  const slow = httpTransport({...opts,timeoutMs:5,send:(_,init)=>new Promise<Response>((_,reject)=>{
    init?.signal?.addEventListener('abort',()=>reject(new Error('timeout')));
  })});
  assert.equal((await slow(req)).error?.code,'TIMEOUT');
});

test('directory queries resolve scoped fixtures and reject unknown districts', async () => {
  const store = createAppStore(mockTransport());
  const api = publicApi.endpoints;
  try {
    const district = await store.dispatch(api.listDistricts.initiate({q:'ayodhya'})).unwrap();
    assert.equal(district.items[0]?.id,districtId);
    const places = await store.dispatch(api.listLocalities.initiate({districtId})).unwrap();
    assert.equal(places.items[0]?.name,'सरयू घाट');
    const unknown = await store.dispatch(api.listLocalities.initiate({districtId:'missing'}));
    assert.deepEqual(unknown.error,{status:404,code:'MISSING'});
  } finally { store.dispatch(publicApi.util.resetApiState()); }
});
