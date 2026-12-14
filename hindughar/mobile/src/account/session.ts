import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { randomUUID } from 'expo-crypto';
import {
  isMobileSession,
  isProfile,
  sessionActions,
  type AppStore,
  type MobileSession,
  type RootState,
  type Reply,
} from '@hg/api-client';
import type { Result } from '@hg/types';
import { request } from '../events/client';

let tokens: MobileSession | undefined;
let refresh: Promise<void> | undefined;
export function result<T>(reply: Reply<T>): T {
  if (reply.error) throw reply.error;
  return reply.data;
}
export function useSession() {
  return { session: useSelector((state: RootState) => state.session) };
}
export async function profile() {
  return result(await request('getProfile', {}, isProfile));
}
export async function verify(
  challengeId: string,
  code: string,
  key: string,
  dispatch: AppStore['dispatch'],
  reauth: boolean,
  active: () => boolean,
) {
  await refresh;
  const previous = tokens;
  const next = result(await request('verifyOtp', { key, body: { challengeId, code } }, isMobileSession));
  if (!isMobileSession(next)) throw new Error('Invalid mobile session');
  if (reauth) {
    if (!tokens || tokens !== previous) throw new Error('Session changed');
    tokens = next;
    return;
  }
  await profile();
  if (!active()) return;
  tokens = next;
  dispatch(sessionActions.changed({ kind: 'member', committee: 'none' }));
}
export async function signOut(dispatch: AppStore['dispatch']) {
  const reply = await request(
    'signOut',
    { key: randomUUID() },
    (v): v is Result<'signOut'> =>
      !!v && typeof v === 'object' && 'accepted' in v && v.accepted === true,
  );
  if (reply.error && reply.error.status !== 401) throw reply.error;
  tokens = undefined;
  dispatch(sessionActions.ended());
}
export function SessionLifecycle() {
  const dispatch = useDispatch<AppStore['dispatch']>();
  useEffect(() => {
    function check() {
      const previous = tokens;
      if (!previous || refresh || Date.parse(previous.expiresAt) > Date.now() + 60000) return;
      refresh = (async () => {
        try {
          const reply = await request(
            'refreshSession',
            { key: randomUUID(), body: { refreshToken: previous.refreshToken } },
            isMobileSession,
          );
          if (tokens !== previous) return;
          if (reply.error) {
            if (reply.error.status === 401 || Date.parse(previous.expiresAt) <= Date.now()) {
              tokens = undefined;
              dispatch(sessionActions.ended());
            }
          } else if (isMobileSession(reply.data)) tokens = reply.data;
        } catch {
          if (tokens === previous && Date.parse(previous.expiresAt) <= Date.now()) {
            tokens = undefined;
            dispatch(sessionActions.ended());
          }
        }
      })().finally(() => {
        refresh = undefined;
      });
    }
    const interval = setInterval(check, 15000);
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => {
      clearInterval(interval);
      sub.remove();
    };
  }, [dispatch]);
  return null;
}
