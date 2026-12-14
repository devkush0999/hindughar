import { CircleCheck, Clock, CircleX } from 'lucide-react';
import { icons } from '@hg/design-tokens';
import { eventCopy, hindi } from '@hg/translations';
import type { PublicEvent } from '@hg/types';
import { Card } from './controls';

const stateIcons = { confirmed: CircleCheck, changed: Clock, cancelled: CircleX };

export function StatusBadge({state}: {state: PublicEvent['state']}) {
  const Icon = stateIcons[state];
  return <strong className={'hg-badge ' + state}>
    <Icon {...icons} aria-hidden="true"/>{hindi[state]}
  </strong>;
}

export function EventCard({event}: {event: PublicEvent}) {
  const copy = eventCopy(event);
  return <Card>
    <div aria-live="polite" aria-atomic="true">
      <small>{event.publicId} · संशोधन {event.version}</small>
      <h2>{event.title}</h2>
      <p>{event.venue} · {copy.date}</p>
      <StatusBadge state={event.state}/>
      <p className={event.state === 'cancelled' ? undefined : 'time'}>{copy.message}</p>
      {copy.previous && <p>{copy.previous}</p>}
      <small>{event.source} · {copy.checked}</small>
    </div>
  </Card>;
}
