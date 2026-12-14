import { View } from 'react-native';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import Clock from 'lucide-react-native/icons/clock';
import CircleX from 'lucide-react-native/icons/circle-x';
import { icons, radius, space, statusTone } from '@hg/design-tokens';
import type { PublicEvent } from '@hg/types';
import { eventCopy, hindi } from '@hg/translations';
import { useTheme } from '../../theme';
import { Card, Label } from './controls';

const stateIcons = { confirmed: CircleCheck, changed: Clock, cancelled: CircleX };

export function StatusBadge({state}: {state: PublicEvent['state']}) {
  const { palette } = useTheme();
  const tone = statusTone(state, palette);
  const Icon = stateIcons[state];
  return <View style={{ flexDirection:'row', alignItems:'center', alignSelf:'flex-start',
    backgroundColor:tone.backgroundColor, borderRadius:radius.control, gap:space.sm,
    paddingVertical:space.sm, paddingHorizontal:space.md, maxWidth:'100%' }}>
    <Icon {...icons} color={tone.color} accessible={false}/>
    <Label variant="action" style={{color:tone.color, flexShrink:1}}>{hindi[state]}</Label>
  </View>;
}

export function EventCard({event}: {event: PublicEvent}) {
  const copy = eventCopy(event);
  return <Card>
    <Label tone="muted">{event.templeName} · {event.venue}</Label>
    <Label variant="title" accessibilityRole="header">{event.title}</Label>
    <Label>{copy.date}</Label>
    <StatusBadge state={event.state}/>
    <Label accessibilityLiveRegion="polite" variant={event.state === 'cancelled' ? 'body' : 'heading'}>
      {copy.message}
    </Label>
    {copy.previous && <Label tone="muted">{copy.previous}</Label>}
    <Label tone="muted" variant="caption">{event.source} · {copy.checked}</Label>
  </Card>;
}
