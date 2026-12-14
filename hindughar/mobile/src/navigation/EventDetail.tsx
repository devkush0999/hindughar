import { Fragment, useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useRoot } from '../discovery/common';
import type { RootRoutes } from './routes';
import { space } from '@hg/design-tokens';
import { revisions } from '@hg/mocks';
import { publicApi } from '@hg/api-client';
import { Reminder } from '../events/Reminder';
import { ShareEvent } from '../events/ShareEvent';
import { Report } from '../events/Report';
import { formatTime, hindi } from '@hg/translations';
import { revisionFilter } from '@hg/validation';
import { useTheme } from '../../theme';
import { Button, Feedback, Label, Loader, TextField } from '../ui/controls';
import { EventCard } from '../ui/event';
import { Overlay } from '../ui/overlay';

export function EventDetail({ route }: NativeStackScreenProps<RootRoutes, 'Event'>) {
  const root = useRoot();
  const { currentData: event, isError, refetch } = publicApi.useGetEventQuery(route.params.publicId);
  async function current() {
    const latest = await refetch().unwrap();
    return latest.version === event?.version && latest.state === event.state;
  }
  const [panel, show] = useState<'history' | 'source' | null>(null);
  const { palette, layout } = useTheme();
  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={{ flex: 1, backgroundColor: palette.paper }}
    >
      <ScrollView
        contentContainerStyle={{
          width: '100%',
          maxWidth: layout.maxContent,
          alignSelf: 'center',
          padding: layout.gutter,
          gap: space.xl,
        }}
      >
        <Label tone="muted">अयोध्या · {hindi.demo}</Label>
        {isError && !event ? (
          <Feedback message={hindi.error} error action={{ label: hindi.retry, onPress: refetch }} />
        ) : !event ? (
          <Loader label="सूचना आ रही है" />
        ) : (
          <>
            {isError && (
              <Feedback
                error
                message="नई जानकारी नहीं मिली। पिछली सूचना दिखाई गई है।"
                action={{ label: hindi.retry, onPress: refetch }}
              />
            )}
            <EventCard event={event} />
            <Fragment key={event.publicId + '-' + event.version}>
              {event.state === 'cancelled' ? (
                <>
                  {event.startsAt && (
                    <Label tone="muted">
                      रद्द होने से पहले तय समय · {formatTime(event.startsAt)} IST
                    </Label>
                  )}
                  <Label>इस कार्यक्रम के लिए न आएँ। रिमाइंडर बंद है।</Label>
                </>
              ) : (
                <Label>प्रवेश निःशुल्क है</Label>
              )}
              <Reminder event={event} current={current} />
              <ShareEvent event={event} current={current} />
              <Report event={event} />
            </Fragment>
            <Button
              label={event.templeName + ' देखें'}
              onPress={() => root.navigate('Temple', { templeId: event.templeId })}
            />
            {event.publicId === 'A100' && event.state !== 'cancelled' && (
              <Button label="संशोधन इतिहास" onPress={() => show('history')} />
            )}
            <Button variant="secondary" label="सूचना का स्रोत" onPress={() => show('source')} />
            {panel === 'history' && <History version={event.version} onClose={() => show(null)} />}
            {panel === 'source' && (
              <Overlay open title="सूचना का स्रोत" placement="dialog" onClose={() => show(null)}>
                <Label>
                  {event.source} · {event.publicId} · संशोधन {event.version}
                </Label>
                <Label tone="muted">{hindi.demo}</Label>
              </Overlay>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function History({ version, onClose }: { version: number; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const filter = revisionFilter(query);
  const [selected, select] = useState(version);
  const matches = revisions.filter((row) => row.version <= version && filter.matches(row));
  const snapshot = matches.find((row) => row.version === selected);
  return (
    <Overlay open title="संशोधन इतिहास" placement="sheet" onClose={onClose}>
      <TextField
        label="कार्यक्रम आईडी"
        placeholder="A100"
        autoCapitalize="characters"
        value={query}
        onChangeText={setQuery}
        error={filter.error}
        maxLength={80}
      />
      {!filter.error &&
        (matches.length ? (
          matches.map((row) => (
            <Button
              key={row.version}
              label={row.version + ' · ' + hindi[row.state]}
              variant={selected === row.version ? 'primary' : 'secondary'}
              selected={selected === row.version}
              onPress={() => select(row.version)}
            />
          ))
        ) : (
          <Feedback
            message="कोई सूचना नहीं मिली"
            action={{ label: 'खोज हटाएँ', onPress: () => setQuery('') }}
          />
        ))}
      {snapshot && (
        <>
          <Label>केवल इतिहास · संशोधन {selected}</Label>
          <EventCard event={snapshot} />
        </>
      )}
    </Overlay>
  );
}
