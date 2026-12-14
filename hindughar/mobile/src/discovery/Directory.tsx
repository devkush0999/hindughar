import { SavedEvents } from '../events/SavedEvents';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  areaQuery,
  discovery,
  publicApi,
  type Place,
  type RootState,
  type FollowMode,
} from '@hg/api-client';
import { space } from '@hg/design-tokens';
import { hindi } from '@hg/translations';
import { Button, Card, Feedback, Label, Loader, TextField } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { Page, useArea, useRoot } from './common';
import { GhatArtwork, Programmes } from './Programmes';
import type { RootRoutes } from '../navigation/routes';

function useTerm(input: string) {
  const [term, setTerm] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setTerm(input.trim()), 250);
    return () => clearTimeout(timer);
  }, [input]);
  return term;
}

export function District() {
  const area = useArea();
  const root = useRoot();
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [district, choose] = useState<Place>();
  const [locality, pick] = useState<Place | undefined>(area.locality);
  const term = useTerm(query);
  const districts = publicApi.useListDistrictsQuery(term ? { q: term } : {});
  const localities = publicApi.useListLocalitiesQuery(
    { districtId: district?.id ?? area.district.id },
    { skip: !district },
  );
  if (!district)
    return (
      <Page>
        <TextField
          label="राज्य या ज़िला"
          value={query}
          onChangeText={setQuery}
          maxLength={80}
          placeholder="अयोध्या"
        />
        {districts.isError ? (
          <Feedback
            error
            message={hindi.error}
            action={{ label: hindi.retry, onPress: districts.refetch }}
          />
        ) : !districts.currentData || term !== query.trim() ? (
          <Loader label="ज़िला खोज रहे हैं" />
        ) : districts.currentData.items.length ? (
          districts.currentData.items.map((row) => (
            <Button
              key={row.id}
              label={row.name + ' · उत्तर प्रदेश'}
              onPress={() => {
                choose(row);
                pick(row.id === area.district.id ? area.locality : undefined);
              }}
            />
          ))
        ) : (
          <Feedback
            message="अभी सेवा केवल अयोध्या में उपलब्ध है।"
            action={{ label: 'खोज हटाएँ', onPress: () => setQuery('') }}
          />
        )}
        <Button variant="secondary" label="बंद करें" onPress={() => root.goBack()} />
      </Page>
    );
  const valid = !locality || localities.currentData?.items.some((item) => item.id === locality.id);
  return (
    <Page>
      <Label variant="title">{district.name} में क्षेत्र चुनें</Label>
      {localities.isError ? (
        <Feedback
          error
          message={hindi.error}
          action={{ label: hindi.retry, onPress: localities.refetch }}
        />
      ) : !localities.currentData ? (
        <Loader label="क्षेत्र खोज रहे हैं" />
      ) : (
        <>
          {[undefined, ...localities.currentData.items].map((row) => {
            const active = locality?.id === row?.id;
            return (
              <Button
                key={row?.id ?? 'all'}
                label={(active ? '✓  ' : '') + (row?.name ?? 'पूरा ज़िला')}
                selected={active}
                variant="secondary"
                onPress={() => pick(row)}
              />
            );
          })}
          <Button
            label="लागू करें"
            disabled={!valid}
            onPress={() => {
              dispatch(discovery.actions.selectArea({ district, ...(locality ? { locality } : {}) }));
              root.goBack();
            }}
          />
        </>
      )}
      <Button variant="secondary" label="ज़िला बदलें" onPress={() => choose(undefined)} />
    </Page>
  );
}

export function Search() {
  const [suggest, showSuggestion] = useState(false);
  const [input, edit] = useState('');
  const term = useTerm(input);
  const area = useArea();
  const root = useRoot();
  const dispatch = useDispatch();
  const recent = useSelector((s: RootState) => s.discovery.recent);
  const { currentData, isError, refetch } = publicApi.useSearchTemplesQuery({
    ...areaQuery(area),
    ...(term ? { q: term } : {}),
  });
  return (
    <Page>
      <TextField
        label="मंदिर या मोहल्ला"
        value={input}
        onChangeText={edit}
        maxLength={80}
        autoFocus
        placeholder="आनंद या Anand"
        hint={area.locality?.name ?? area.district.name}
      />
      {!input && recent.length > 0 && (
        <>
          <Label variant="action">हाल की खोज</Label>
          {recent.map((item) => (
            <View key={item} style={{ flexDirection: 'row', gap: space.sm }}>
              <View style={{ flex: 1 }}>
                <Button variant="secondary" label={item} onPress={() => edit(item)} />
              </View>
              <Button
                variant="secondary"
                label="हटाएँ"
                onPress={() => dispatch(discovery.actions.forget(item))}
              />
            </View>
          ))}
        </>
      )}
      {isError ? (
        <Feedback error message={hindi.error} action={{ label: hindi.retry, onPress: refetch }} />
      ) : !currentData || input.trim() !== term ? (
        <Loader label="खोज जारी है" />
      ) : currentData.items.length ? (
        currentData.items.map((t) => (
          <Button
            key={t.id}
            variant="secondary"
            label={[t.name, t.landmark].filter(Boolean).join(' · ')}
            onPress={() => {
              dispatch(discovery.actions.remember(term));
              root.navigate('Temple', { templeId: t.id });
            }}
          />
        ))
      ) : (
        <Feedback
          message="मंदिर नहीं मिला। नाम या क्षेत्र बदलकर देखें।"
          action={{ label: 'खोज हटाएँ', onPress: () => edit('') }}
        />
      )}
      {!isError && currentData?.items.length === 0 && input.trim() === term && (
        <Button label="मंदिर जोड़ने का सुझाव दें" onPress={() => showSuggestion(true)} />
      )}
      {suggest && <Suggestion initialName={term} close={() => showSuggestion(false)} />}
      <Button variant="secondary" label="क्षेत्र बदलें" onPress={() => root.navigate('District')} />
    </Page>
  );
}

function Suggestion({ initialName, close }: { initialName: string; close: () => void }) {
  const area = useArea();
  const [name, setName] = useState(initialName);
  const [place, setPlace] = useState(area.locality?.name ?? '');
  const [tried, attempt] = useState(false);
  const [receipt, finish] = useState<string>();
  const [save, { isLoading, isError }] = publicApi.useSuggestTempleMutation();
  async function submit() {
    attempt(true);
    if (!name.trim() || !place.trim() || isLoading) return;
    const result = await save({
      name: name.trim(),
      locality: place.trim(),
      districtId: area.district.id,
    });
    if (result.data) finish(result.data.caseId);
  }
  return (
    <Overlay
      open
      title={receipt ? 'सुझाव की रसीद' : 'नया मंदिर सुझाएँ'}
      placement="sheet"
      onClose={close}
    >
      {receipt ? (
        <>
          <Label>जाँच बाकी है · डेमो</Label>
          <Label selectable>{receipt}</Label>
          <Label>इस अभ्यास में सुझाव समिति को नहीं भेजा गया है।</Label>
        </>
      ) : (
        <>
          <Label>डेमो · सिर्फ़ काल्पनिक जानकारी भरें।</Label>
          <TextField
            label="मंदिर का नाम"
            value={name}
            onChangeText={setName}
            editable={!isLoading}
            maxLength={100}
            error={tried && !name.trim() ? 'नाम लिखें' : ''}
          />
          <TextField
            label="मोहल्ला या गाँव"
            value={place}
            onChangeText={setPlace}
            editable={!isLoading}
            maxLength={100}
            error={tried && !place.trim() ? 'स्थान लिखें' : ''}
          />
          {isError && <Label tone="cancelled">सुझाव सेव नहीं हुआ। फिर कोशिश करें।</Label>}
          <Button label="सुझाव सेव करें" loading={isLoading} onPress={submit} />
        </>
      )}
    </Overlay>
  );
}

const modes: Record<FollowMode, string> = {
  changes: 'सिर्फ बदलाव',
  digest: 'शुक्रवार का सारांश और बदलाव',
  silent: 'बिना सूचना',
};

export function Temple({ route }: NativeStackScreenProps<RootRoutes, 'Temple'>) {
  const id = route.params.templeId;
  const { currentData: temple, isError, refetch } = publicApi.useGetTempleQuery(id);
  const dispatch = useDispatch();
  const follow = useSelector((s: RootState) => s.discovery.follows[id]);
  const [dialog, show] = useState<'follow' | 'remove'>();
  const [mode, select] = useState<FollowMode>('silent');
  if (isError)
    return (
      <Page>
        <Feedback error message={hindi.error} action={{ label: hindi.retry, onPress: refetch }} />
      </Page>
    );
  if (!temple)
    return (
      <Page>
        <Loader label="मंदिर की जानकारी आ रही है" />
      </Page>
    );
  return (
    <Page>
      <Card>
        <GhatArtwork />
        <Label variant="heading">{temple.name}</Label>
        <Label>{temple.landmark} · अयोध्या</Label>
        <Label tone="muted">{hindi.demo}</Label>
        <Button
          label={follow ? '✓ मेरी सूची में · विकल्प बदलें' : 'मंदिर से जुड़ें'}
          onPress={() => {
            select(follow?.mode ?? 'silent');
            show('follow');
          }}
        />
        {follow && <Label variant="caption">{modes[follow.mode]} · डेमो</Label>}
      </Card>
      <Label variant="title">आने वाले कार्यक्रम</Label>
      <Programmes templeId={temple.id} />
      <Card>
        <Label variant="action">रोज़ की आरती</Label>
        <Label>{temple.timings || hindi.unknown}</Label>
        {temple.checkedAt && (
          <Label variant="caption" tone="muted">
            {temple.verified ? 'समिति की पुष्टि' : 'पिछली जानकारी'} ·{' '}
            {new Date(temple.checkedAt).toLocaleDateString('hi-IN', { timeZone: 'Asia/Kolkata' })}
          </Label>
        )}
      </Card>
      {dialog === 'follow' && (
        <Overlay open placement="sheet" title="मंदिर की सूचनाएँ" onClose={() => show(undefined)}>
          <Label tone="muted">यह डेमो पसंद सिर्फ़ इस सत्र में रखेगा। फ़ोन पर सूचना नहीं आएगी।</Label>
          {(Object.keys(modes) as FollowMode[]).map((value) => (
            <Button
              key={value}
              label={(mode === value ? '✓  ' : '') + modes[value]}
              selected={mode === value}
              variant="secondary"
              onPress={() => select(value)}
            />
          ))}
          <Button
            label="सेव करें"
            onPress={() => {
              dispatch(discovery.actions.follow({ temple, mode }));
              show(undefined);
            }}
          />
          {follow && <Button variant="secondary" label="सूची से हटाएँ" onPress={() => show('remove')} />}
        </Overlay>
      )}
      {dialog === 'remove' && (
        <Overlay open placement="dialog" title="मंदिर को सूची से हटाएँ?" onClose={() => show(undefined)}>
          <Label>अलग से चुने गए कार्यक्रमों के रिमाइंडर बने रहेंगे।</Label>
          <Button
            label="हाँ, हटाएँ"
            onPress={() => {
              dispatch(discovery.actions.unfollow(id));
              show(undefined);
            }}
          />
        </Overlay>
      )}
    </Page>
  );
}

export function Library() {
  const root = useRoot();
  const follows = useSelector((s: RootState) => s.discovery.follows);
  return (
    <Page>
      <SavedEvents />
      <Label variant="title">मेरे मंदिर</Label>
      {Object.keys(follows).length ? (
        Object.values(follows).map(({ temple }) => (
          <Button
            key={temple.id}
            label={temple.name + ' · ' + temple.landmark}
            variant="secondary"
            onPress={() => root.navigate('Temple', { templeId: temple.id })}
          />
        ))
      ) : (
        <Feedback
          message="अभी कोई मंदिर सेव नहीं है"
          action={{
            label: 'मंदिर खोजें',
            onPress: () =>
              root.navigate('Main', {
                screen: 'Tabs',
                params: { screen: 'Home', params: { screen: 'Search', initial: false } },
              }),
          }}
        />
      )}
    </Page>
  );
}
