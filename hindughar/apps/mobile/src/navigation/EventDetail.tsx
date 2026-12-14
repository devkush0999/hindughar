import { useState, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootRoutes } from './routes';
import { space } from '@hg/design-tokens';
import { sampleTransport, revisions } from '@hg/mocks';
import { createPublicClient } from '@hg/api-client';
import type { PublicEvent } from '@hg/types';
import { hindi } from '@hg/translations';
import { revisionFilter } from '@hg/validation';
import { useTheme } from '../../theme';
import { Button, Feedback, Label, Loader, TextField } from '../ui/controls';
import { EventCard } from '../ui/event';
import { Overlay } from '../ui/overlay';

export function EventDetail({route}: NativeStackScreenProps<RootRoutes, "Event">) {
  const [version, select] = useState(2);
  const [attempt, retry] = useState(0);
  const [event, setEvent] = useState<PublicEvent>();
  const [failed, setFailed] = useState(false);
  const [panel, show] = useState<'history' | 'source' | null>(null);
  const { palette, layout } = useTheme();
  useEffect(() => {
    let active = true;
    createPublicClient(sampleTransport(version)).getEvent(route.params.publicId)
      .then(value => { if (active) setEvent(value); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [version, attempt, route.params.publicId]);

  return <SafeAreaView edges={["bottom","left","right"]} style={{flex:1, backgroundColor:palette.paper}}>
    <ScrollView contentContainerStyle={{width:'100%', maxWidth:layout.maxContent,
      alignSelf:'center', padding:layout.gutter, gap:space.xl}}>

      <Label tone="muted">अयोध्या · {hindi.demo}</Label>
      {failed ? <Feedback message={hindi.error} error action={{label:hindi.retry,
        onPress:() => {setFailed(false); retry(n => n+1);}}}/> :
        !event || event.version !== version ? <Loader label="सूचना आ रही है"/> : <>
          <EventCard event={event}/>
          <Button label="संशोधन इतिहास" onPress={() => show('history')}/>
          <Button variant="secondary" label="सूचना का स्रोत" onPress={() => show('source')}/>
          {panel === 'history' && <History version={version} onSelect={v => {select(v); show(null);}}
            onClose={() => show(null)}/>}
          {panel === 'source' && <Overlay open title="सूचना का स्रोत" placement="dialog" onClose={() => show(null)}>
            <Label>{event.source} · {event.publicId} · संशोधन {event.version}</Label>
            <Label tone="muted">{hindi.demo}</Label>
          </Overlay>}
        </>}
    </ScrollView>
  </SafeAreaView>;
}

function History({version, onSelect, onClose}: {
  version: number; onSelect: (v:number) => void; onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const filter = revisionFilter(query);
  const matches = revisions.filter(filter.matches);
  return <Overlay open title="संशोधन इतिहास" placement="sheet" onClose={onClose}>
    <TextField label="कार्यक्रम आईडी" placeholder="A100" autoCapitalize="characters"
      value={query} onChangeText={setQuery} error={filter.error} maxLength={80}/>
    {!filter.error && (matches.length ? matches.map(row =>
      <Button key={row.version} label={row.version + ' · ' + hindi[row.state]}
        variant={version === row.version ? 'primary' : 'secondary'}
        selected={version === row.version} onPress={() => onSelect(row.version)}/>
    ) : <Feedback message="कोई सूचना नहीं मिली" action={{label:'खोज हटाएँ', onPress:() => setQuery('')}}/>)}
  </Overlay>;
}
