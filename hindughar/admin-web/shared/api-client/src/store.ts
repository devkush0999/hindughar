import { discovery } from './discovery';
import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createApi, type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import type { Body, Query, Result, PublicEvent, Temple } from '@hg/types';
import { isPublicEvent, validId } from '@hg/validation';
import { failure, type ApiError, type Transport } from './transport';

export type Session =
  | { kind:'guest' }
  | { kind:'member'; committee:'none' | 'pending' | 'active' | 'frozen' };

const session = createSlice({
  name:'session',
  initialState: (): Session => ({kind:'guest'}),
  reducers: {
    changed: (_state, action: PayloadAction<Session>) => action.payload,
    ended: (): Session => ({kind:'guest'}),
  },
});
export const sessionActions = session.actions;

type PublicRequest =
  | {operation:'suggestTemple'; body:Body<'suggestTemple'>}
  | {operation:'listDistricts'; query:Query<'listDistricts'>}
  | {operation:'listLocalities'; path:{districtId:string}; query:Query<'listLocalities'>}
  | {operation:'getEvent'; path:{publicId:string}}
  | {operation:'getTemple'; path:{templeId:string}}
  | {operation:'listEvents'; query:Query<'listEvents'>}
  | {operation:'searchTemples'; query:Query<'searchTemples'>};

function isTemple(value: unknown): value is Temple {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string,unknown>;
  return ['id','name','districtId','localityId'].every(k => typeof row[k] === 'string' && row[k].length > 0)
    && typeof row.verified === 'boolean';
}

function validResponse(request:PublicRequest, data:unknown) {
  if (request.operation === 'suggestTemple') {
    return !!data && typeof data === 'object' && 'caseId' in data && typeof data.caseId === 'string' &&
      'status' in data && data.status === 'received';
  }
  if (request.operation === 'getEvent') return isPublicEvent(data) && data.publicId === request.path.publicId;
  if (request.operation === 'getTemple') return isTemple(data) && data.id === request.path.templeId;
  if (!data || typeof data !== 'object' || !('items' in data) || !Array.isArray(data.items)) return false;
  if ('nextCursor' in data && typeof data.nextCursor !== 'string') return false;
  if (request.operation === 'listDistricts' || request.operation === 'listLocalities') {
    return data.items.every(row => row && typeof row.id === 'string' && validId(row.id)
      && typeof row.name === 'string' && row.name.trim().length > 0);
  }
  return request.operation === 'listEvents' ? data.items.every(isPublicEvent) : data.items.every(isTemple);
}

const baseQuery: BaseQueryFn<PublicRequest,unknown,ApiError> = async (request, api) => {
  if ('path' in request && !Object.values(request.path).every(validId)) return {error:failure(422)};
  try {
    const transport = api.extra as Transport;
    const response = await transport({...request,signal:api.signal});
    if (response.error) return {error:response.error};
    return validResponse(request,response.data) ? {data:response.data} :
      {error:{status:0,code:'INVALID_RESPONSE'}};
  } catch {
    return {error:failure(0)};
  }
};

export const publicApi = createApi({
  reducerPath:'publicApi', baseQuery, tagTypes:['Event','Temple'],
  refetchOnMountOrArgChange:true, refetchOnFocus:true, refetchOnReconnect:true,
  endpoints: build => ({
    suggestTemple: build.mutation<Result<'suggestTemple'>,Body<'suggestTemple'>>({
      query: body => ({operation:'suggestTemple',body}),
    }),
    listDistricts: build.query<Result<'listDistricts'>,Query<'listDistricts'>>({
      query: query => ({operation:'listDistricts',query}),
    }),
    listLocalities: build.query<Result<'listLocalities'>,Query<'listLocalities'> & {districtId:string}>({
      query: ({districtId,...query}) => ({operation:'listLocalities',path:{districtId},query}),
    }),
    getEvent: build.query<PublicEvent,string>({
      query: publicId => ({operation:'getEvent',path:{publicId}}),
      providesTags: (_result,_error,id) => [{type:'Event',id}],
      merge(current,incoming) { if (incoming.version >= current.version) return incoming; },
    }),
    listEvents: build.query<Result<'listEvents'>,Query<'listEvents'>>({
      query: query => ({operation:'listEvents',query}),
      providesTags: result => [{type:'Event',id:'LIST'}, ...(result?.items ?? []).map(e => ({type:'Event' as const,id:e.publicId}))],
    }),
    getTemple: build.query<Temple,string>({
      query: templeId => ({operation:'getTemple',path:{templeId}}),
      providesTags: (_result,_error,id) => [{type:'Temple',id}],
    }),
    searchTemples: build.query<Result<'searchTemples'>,Query<'searchTemples'>>({
      query: query => ({operation:'searchTemples',query}),
      providesTags: ['Temple'],
    }),
  }),
});

export function createAppStore(transport:Transport) {
  return configureStore({
    reducer:{discovery:discovery.reducer,session:session.reducer,publicApi:publicApi.reducer},
    middleware:defaults => defaults({thunk:{extraArgument:transport}}).concat(publicApi.middleware),
    devTools:false,
  });
}
export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
