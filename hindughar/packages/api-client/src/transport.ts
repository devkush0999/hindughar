import { routes, type Body, type Operation, type Path, type Query, type Result } from '@hg/types';
import { validId } from '@hg/validation';

type Args<T, K extends string> = [T] extends [never] ? { [P in K]?: never } : { [P in K]: T };
export type Input<K extends Operation> = Args<Path<K>, 'path'> & Args<Query<K>, 'query'> &
  Args<Body<K>, 'body'> & (typeof routes[K]['method'] extends 'GET'
    ? { key?: never } : { key: string });

export type ApiError = {
  status: number;
  code: 'NETWORK' | 'TIMEOUT' | 'ABORTED' | 'INVALID' | 'AUTH' | 'DENIED' | 'MISSING'
    | 'CONFLICT' | 'RATE_LIMIT' | 'SERVER' | 'INVALID_RESPONSE';
  retryAfterSeconds?: number;
};

export function failure(status: number, retry?: unknown): ApiError {
  const code = status === 401 ? 'AUTH' : status === 403 ? 'DENIED' : status === 404 ? 'MISSING'
    : status === 409 ? 'CONFLICT' : status === 429 ? 'RATE_LIMIT' : status >= 500 ? 'SERVER'
    : status === 0 ? 'NETWORK' : 'INVALID';
  const seconds = typeof retry === 'string' && /^\d+$/.test(retry) ? Number(retry) : retry;
  return {status, code, ...(typeof seconds === 'number' && Number.isSafeInteger(seconds) && seconds >= 0
    ? {retryAfterSeconds:seconds} : {})};
}

export type Reply<T> = { data: T; error?: never } | { error: ApiError; data?: never };
export type Request = {
  operation: Operation; path?: Record<string,string>; query?: Record<string,unknown>;
  body?: unknown; key?: string; signal: AbortSignal;
};
export type Transport = (request: Request) => Promise<Reply<unknown>>;
export type Credentials = {
  bearer?: string; browserSession?: boolean; csrf?: string;
  installation?: string; invite?: string;
};
export type HttpOptions = {
  publicOrigin: string;
  staffOrigin: string;
  credentials: (scope: 'staff' | 'consumer') => Credentials;
  expired?: (scope: 'staff' | 'consumer') => void;
  timeoutMs?: number;
  send?: typeof fetch;
};

function buildPath(request: Request) {
  const path = routes[request.operation].path.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = request.path?.[name];
    if (!value || !validId(value)) throw new Error('Invalid route parameter');
    return value;
  });
  const pairs: string[] = [];
  for (const [key, value] of Object.entries(request.query ?? {})) {
    if (value === undefined) continue;
    for (const entry of Array.isArray(value) ? value : [value]) {
      pairs.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(entry)));
    }
  }
  return path + (pairs.length ? '?' + pairs.join('&') : '');
}

export function httpTransport(options: HttpOptions): Transport {
  for (const origin of [options.publicOrigin, options.staffOrigin]) {
    if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(origin)) throw new Error('HTTPS origin required');
  }
  if (new URL(options.publicOrigin).origin === new URL(options.staffOrigin).origin) {
    throw new Error('Staff origin must be isolated');
  }
  return async request => {
    const { operation, key, signal, body } = request;
    const {staff, actor, method} = routes[operation];
    const scope = staff ? 'staff' : 'consumer';
    const write = method !== 'GET';
    const reauth = operation === 'verifyOtp' ||
      (operation === 'requestOtp' && (body as Body<'requestOtp'>)?.purpose === 'reauth');
    const needsUser = !staff && !['public','link','device'].includes(actor);
    const headers: Record<string,string> = {Accept:'application/json'};
    let path: string;
    try { path = buildPath(request); } catch { return {error:failure(422)}; }
    if (write) {
      if (!key || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(key)) return {error:failure(422)};
      headers['Idempotency-Key'] = key;
    }
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const auth = options.credentials(scope);
    const cookie = staff || Boolean(auth.browserSession && (needsUser || reauth));
    if (staff && actor === 'staff' && !auth.browserSession) return {error:failure(401)};
    if (cookie && write) {
      if (!auth.csrf) return {error:failure(403)};
      headers['X-CSRF-Token'] = auth.csrf;
    }
    if (!cookie && (needsUser || reauth)) {
      if (!auth.bearer && (needsUser || operation === 'requestOtp')) return {error:failure(401)};
      if (auth.bearer) headers.Authorization = 'Bearer ' + auth.bearer;
    }
    if (actor === 'device') {
      if (!auth.installation) return {error:failure(401)};
      headers['X-Installation-Key'] = auth.installation;
    }
    if (actor === 'guest' || actor === 'link') {
      if (!auth.invite) return {error:failure(404)};
      headers['X-Invite-Handle'] = auth.invite;
    }
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal.aborted) return {error:{code:'ABORTED',status:0}};
    signal.addEventListener('abort',abort);
    const timer = setTimeout(abort, options.timeoutMs ?? 10000);
    try {
      const origin = staff ? options.staffOrigin : options.publicOrigin;
      const response = await (options.send ?? fetch)(origin + '/api/v1' + path,{
        method, headers, signal:controller.signal, redirect:'error',
        credentials:cookie ? 'include' : 'omit',
        ...(body !== undefined ? {body:JSON.stringify(body)} : {}),
      });
      if (response.status === 401 && (needsUser || actor === 'staff')) {
        const current = options.credentials(scope);
        if (current.bearer === auth.bearer && current.csrf === auth.csrf) options.expired?.(scope);
      }
      if (!response.ok) {
        const retry = response.headers.get('Retry-After');
        return {error:failure(response.status, retry)};
      }
      const data: unknown = await response.json();
      return {data};
    } catch (error) {
      const code = signal.aborted ? 'ABORTED' : controller.signal.aborted ? 'TIMEOUT'
        : error instanceof SyntaxError ? 'INVALID_RESPONSE' : 'NETWORK';
      return {error:{status:0,code}};
    } finally {
      clearTimeout(timer);
      signal.removeEventListener('abort',abort);
    }
  };
}

// Private requests stay outside the shared Redux cache. Validate each response
// before it reaches a feature, including authentication responses.
export function createClient(transport: Transport) {
  return async function call<K extends Operation>(
    operation: K, input: Input<K>, accepts: (value: unknown) => value is Result<K>,
    signal = new AbortController().signal,
  ): Promise<Reply<Result<K>>> {
    const result = await transport({operation,...input,signal});
    if (result.error) return result;
    return accepts(result.data) ? {data:result.data} : {error:{status:0,code:'INVALID_RESPONSE'}};
  };
}
