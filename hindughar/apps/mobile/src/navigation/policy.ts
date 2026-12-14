import { validId } from '@hg/validation';

export type Session =
  | { kind: 'guest' }
  | { kind: 'member'; committee: 'none' | 'pending' | 'active' | 'frozen' };

export type ProtectedArea = 'Family' | 'Committee' | 'Account' | 'GuestRequest';

export function destination(area: ProtectedArea, session: Session) {
  if (session.kind === 'guest') return 'SignIn';
  if (area !== 'Committee') return area;
  switch (session.committee) {
    case 'active': return 'Committee';
    case 'frozen': return 'Denied';
    case 'pending': return 'Pending';
    case 'none': return 'Apply';
  }
}

export type Target =
  | { screen: 'Event'; publicId: string }
  | { screen: 'Home' | 'Unavailable' | 'Invite' };

// Only the neutral gate can enter navigation state. The fragment is for a
// future exchange service and must never be persisted as a route parameter.
export function parseLink(raw: string): Target | null {
  if (raw.length > 4096 || /[\s\\]/.test(raw)) return null;
  const web = /^https:\/\/(hindughar\.com|ayodhyawale\.com)(?=\/|$|[?#])/i.exec(raw);
  const dev = /^hindughar-dev:\/\//i.exec(raw);
  if (!web && !dev) return null;
  const path = web ? raw.slice(web[0].length) : '/' + raw.slice(dev![0].length).replace(/^\//, '');
  const clean = path.split(/[?#]/, 1)[0];
  if (!clean || clean === '/' || clean === '/d/ayodhya') return {screen:'Home'};
  if (clean === '/invite') {
    const valid = web?.[1]?.toLowerCase() === 'hindughar.com' && /^\/invite#[A-Za-z0-9_-]{24,512}$/.test(path);
    return {screen:valid ? 'Invite' : 'Unavailable'};
  }
  const publicId = /^\/e\/([^/]+)\/?$/.exec(clean)?.[1];
  if (publicId && validId(publicId)) return { screen:'Event', publicId };
  return {screen:'Unavailable'};
}

// A warm link takes precedence over a slow launch URL. Retain only safe targets.
export function linkQueue(open: (target: Target) => void) {
  let ready = false;
  let pending: Target | null = null;
  let warm = false;
  function flush() {
    if (!ready || !pending) return;
    const next = pending;
    pending = null;
    open(next);
  }
  return {
    ready() { ready = true; flush(); },
    receive(raw: string | null, initial = false) {
      if (!raw || (initial && warm)) return;
      const target = parseLink(raw);
      if (!target) return;
      if (!initial) warm = true;
      pending = target;
      flush();
    },
  };
}
