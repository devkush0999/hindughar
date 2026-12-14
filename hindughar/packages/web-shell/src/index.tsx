import { useState } from 'react';
import { colors } from '@hg/design-tokens';
import { revisions } from '@hg/mocks';
import { hindi, formatTime } from '@hg/translations';
import './shell.css';

export function Workspace({role}: {role: 'admin' | 'committee'}) {
  const [selected, select] = useState(2);
  const event = revisions.find(row => row.version === selected);
  if (!event) return <p>{hindi.error}</p>;
  return <main style={{color: colors.ink}}>
    <header><strong>HinduGhar</strong><span>{hindi.demo}</span></header>
    <h1>{role === 'admin' ? 'सूचना की जाँच' : 'समिति का सूचना पटल'}</h1>
    <p>{event.templeName} · अयोध्या</p>
    <section aria-live="polite">
      <small>{event.publicId} / संशोधन {event.version}</small>
      <h2>{event.title}</h2>
      <strong style={{color: colors.changed}}>{hindi[event.state]}</strong>
      <p>{event.state === 'cancelled' ? event.reason :
        event.startsAt ? formatTime(event.startsAt) + ' IST' : hindi.unknown}</p>
      <p>{event.source} · {event.venue}</p>
    </section>
    <h3>{role === 'admin' ? 'संशोधन इतिहास' : 'सूचना का पूर्वावलोकन'}</h3>
    <nav aria-label="संशोधन">
      {revisions.map(row => <button key={row.version} aria-pressed={selected === row.version}
        onClick={() => select(row.version)}>{row.version} · {hindi[row.state]}</button>)}
    </nav>
  </main>;
}
