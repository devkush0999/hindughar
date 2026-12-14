import { useState } from 'react';
import { Clock, CircleX, CircleCheck } from 'lucide-react';
import { icons } from '@hg/design-tokens';
import { revisions } from '@hg/mocks';
import { hindi, formatTime } from '@hg/translations';
import { variables } from './theme';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/noto-sans-devanagari';
import './shell.css';

const stateIcons = { confirmed: CircleCheck, changed: Clock, cancelled: CircleX };

export function Workspace({role}: {role: 'admin' | 'committee'}) {
  const [selected, select] = useState(2);
  const event = revisions.find(row => row.version === selected);
  if (!event) return <p>{hindi.error}</p>;
  const Icon = stateIcons[event.state];
  return <main style={variables}>
    <header><strong>HinduGhar</strong><span>{hindi.demo}</span></header>
    <h1>{role === 'admin' ? 'सूचना की जाँच' : 'समिति का सूचना पटल'}</h1>
    <p>{event.templeName} · अयोध्या</p>
    <section aria-live="polite" aria-atomic="true">
      <small>{event.publicId} / संशोधन {event.version}</small>
      <h2>{event.title}</h2>
      <strong className={event.state}><Icon {...icons} aria-hidden="true"/>{hindi[event.state]}</strong>
      {event.state === 'cancelled' ? <p>{event.reason}</p> : <>
        <p className="time">{event.startsAt ? formatTime(event.startsAt) + ' IST' : hindi.unknown}</p>
        {event.previousStart && <p>पहले {formatTime(event.previousStart)} IST था</p>}
      </>}
      <p>{event.source} · {event.venue}</p>
    </section>
    <h3>{role === 'admin' ? 'संशोधन इतिहास' : 'सूचना का पूर्वावलोकन'}</h3>
    <nav aria-label="संशोधन">
      {revisions.map(row => <button key={row.version} aria-pressed={selected === row.version}
        onClick={() => select(row.version)}>{row.version} · {hindi[row.state]}</button>)}
    </nav>
  </main>;
}
