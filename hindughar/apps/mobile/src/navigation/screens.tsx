import { useDeferredValue, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@hg/design-tokens';
import { districtId } from '@hg/mocks';
import { useDispatch, useSelector } from 'react-redux';
import { publicApi, sessionActions, type RootState, type Session } from '@hg/api-client';
import { hindi } from '@hg/translations';
import { useTheme } from '../../theme';
import { Button, Card, Feedback, Label, Loader, TextField } from '../ui/controls';
import { EventCard } from '../ui/event';
import { destination } from './policy';
import type { RootRoutes, HomeRoutes, CalendarRoutes, ProfileRoutes } from './routes';

export function useSession() {
  const session = useSelector((state:RootState) => state.session);
  const dispatch = useDispatch();
  return {session, change:(next:Session) => dispatch(
    next.kind === 'guest' ? sessionActions.ended() : sessionActions.changed(next)
  )};
}
export const useRoot = () => useNavigation<NativeStackNavigationProp<RootRoutes>>();


function Page({ children }: { children: ReactNode }) {
  const { layout } = useTheme();
  const insets = useSafeAreaInsets();
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  useScrollToTop(ref);
  return <ScrollView ref={ref} keyboardShouldPersistTaps="handled" contentContainerStyle={{
    width:'100%', maxWidth:layout.maxContent, alignSelf:'center', gap:space.lg,
    padding: layout.gutter, paddingBottom:layout.gutter + insets.bottom,
  }}>
    {children}
  </ScrollView>;
}

function ProgrammeLink({templeId}: {templeId?:string}) {
  const navigation = useRoot();
  const {currentData, isError, refetch} = publicApi.useListEventsQuery({
    districtId, ...(templeId ? {templeIds:[templeId]} : {}),
  });
  if (isError) return <Feedback error message={hindi.error} action={{label:hindi.retry,onPress:refetch}}/>;
  if (!currentData) return <Loader label="सूचना आ रही है"/>;
  const sample = currentData.items[0];
  if (!sample) return <Feedback message="कोई कार्यक्रम नहीं मिला"/>;
  return <>
    <EventCard event={sample}/>
    <Button label="कार्यक्रम देखें" onPress={() => navigation.navigate('Event', {publicId:sample.publicId})}/>
  </>;
}

export function Feed({ navigation }: NativeStackScreenProps<HomeRoutes,'Feed'>) {
  const root = useRoot();
  return <Page>
    <Label tone="muted">{hindi.demo}</Label>
    <Button variant="secondary" label="अयोध्या · ज़िला चुनें" onPress={() => root.navigate('District')}/>
    <Button variant="secondary" label="मंदिर खोजें" onPress={() => navigation.navigate('Search')}/>
    <ProgrammeLink/>
    <Button variant="secondary" label="सूचनाएँ" onPress={() => navigation.navigate('Updates')}/>
  </Page>;
}

export function Search() {
  const [query, setQuery] = useState('');
  const root = useRoot();
  const term = useDeferredValue(query.trim());
  const {currentData, isError, refetch} = publicApi.useSearchTemplesQuery({districtId,...(term ? {q:term} : {})});
  return <Page>
    <TextField label="मंदिर का नाम" value={query} onChangeText={setQuery} maxLength={80}/>
    {isError ? <Feedback error message={hindi.error} action={{label:hindi.retry,onPress:refetch}}/> :
      !currentData || term !== query.trim() ? <Loader label="खोज जारी है"/> :
      currentData.items.length ? currentData.items.map(row =>
        <Button key={row.id} label={[row.name,row.landmark].filter(Boolean).join(' · ')}
          onPress={() => root.navigate('Temple',{templeId:row.id})}/>) :
        <Feedback message="मंदिर नहीं मिला" action={{label:'खोज हटाएँ', onPress:() => setQuery('')}}/>}
  </Page>;
}

export function Temple({route}: NativeStackScreenProps<RootRoutes,'Temple'>) {
  const {currentData, isError, refetch} = publicApi.useGetTempleQuery(route.params.templeId);
  return <Page>{isError ? <Feedback error message={hindi.error} action={{label:hindi.retry,onPress:refetch}}/> :
    currentData ? <><Label variant="title">{currentData.name}</Label><ProgrammeLink templeId={currentData.id}/></> :
    <Loader label="मंदिर की जानकारी आ रही है"/>}</Page>;
}

export function Updates() {
  const root = useRoot();
  const {currentData,isError} = publicApi.useListEventsQuery({districtId});
  const rows = currentData?.items.filter(row => row.state !== 'confirmed');
  return <Page>{isError ? <Feedback error message={hindi.error}/> :
    !rows ? <Loader label="सूचनाएँ आ रही हैं"/> :
    rows.length ? rows.map(row => <Button key={row.publicId} label={row.title+' · '+hindi[row.state]}
      onPress={() => root.navigate('Event',{publicId:row.publicId})}/>) : <Feedback message="कोई नई सूचना नहीं है"/>}
  </Page>;
}

export function Programme({ navigation }: NativeStackScreenProps<CalendarRoutes,'Programme'>) {
  return <Page>
    <Button variant="secondary" label="फ़िल्टर" onPress={() => navigation.navigate('Filters')}/>
    <ProgrammeLink/>
  </Page>;
}

export function Library() {
  const root = useRoot();
  return <Page><Feedback message="अभी कोई कार्यक्रम सेव नहीं है" action={{
    label:'कार्यक्रम देखें', onPress:() => root.navigate('Main',{screen:'Tabs',params:{screen:'Calendar'}}),
  }}/></Page>;
}

export function Overview({navigation}: NativeStackScreenProps<ProfileRoutes,'Overview'>) {
  const root = useRoot();
  const {session, change} = useSession();
  return <Page>
    <Button label={session.kind === 'guest' ? 'साइन इन करें' : 'मेरा खाता'}
      onPress={() => root.navigate('Access',{area:'Account'})}/>
    <Button variant="secondary" label="सूचना सेटिंग" onPress={() => navigation.navigate('Preferences')}/>
    <Button variant="secondary" label="परिवार के कार्यक्रम" onPress={() => root.navigate('Access',{area:'Family'})}/>
    {session.kind === 'member' && <Button variant="secondary" label="साइन आउट"
      onPress={() => change({kind:'guest'})}/>}
  </Page>;
}

export function Invite() {
  const root = useRoot();
  return <Page>
    <Label variant="title">निजी निमंत्रण</Label>
    <Label>जानकारी देखने के लिए अनुमति चाहिए।</Label>
    <Button label="अनुमति का अनुरोध" onPress={() => root.navigate('Access',{area:'GuestRequest'})}/>
  </Page>;
}

const labels = {
  Family:'परिवार के कार्यक्रम', Account:'मेरा खाता', Committee:'समिति का सूचना पटल',
  Apply:'समिति की मान्यता के लिए आवेदन', Pending:'समिति की पुष्टि बाकी है',
  Denied:'इस समिति का प्रवेश रोका गया है', GuestRequest:'अनुमति मिलने तक निमंत्रण निजी रहेगा।',
} as const;

export function Access({route}: NativeStackScreenProps<RootRoutes,'Access'>) {
  const {session, change} = useSession();
  const target = destination(route.params.area, session);
  if (target === 'SignIn') return <Page>
    <Label variant="title">साइन इन करें</Label>
    <Label>इस सुविधा के लिए मोबाइल नंबर की पुष्टि ज़रूरी है।</Label>
    {__DEV__ ? <Card>
      <Label>{hindi.demo} · स्थानीय परीक्षण</Label>
      <Button label="डेमो सदस्य" onPress={() => change({kind:'member',committee:'none'})}/>
      <Button variant="secondary" label="डेमो समिति" onPress={() => change({kind:'member',committee:'active'})}/>
    </Card> : <Label>साइन इन अभी उपलब्ध नहीं है।</Label>}
  </Page>;
  return <Page><Label variant="title">{labels[target]}</Label>
    <Label tone="muted">{hindi.demo}</Label>
    <Button variant="secondary" label="साइन आउट" onPress={() => change({kind:'guest'})}/>
  </Page>;
}

export function Note({message}: {message:string}) {
  return <Page><Feedback message={message}/></Page>;
}

export function District() {
  const districts = publicApi.useListDistrictsQuery({});
  const localities = publicApi.useListLocalitiesQuery({districtId});
  if (districts.isError || localities.isError) return <Page>
    <Feedback error message={hindi.error} action={{label:hindi.retry,onPress:() => {
      void districts.refetch();
      void localities.refetch();
    }}}/>
  </Page>;
  const current = districts.data?.items.find(item => item.id === districtId);
  return <Page>
    {!districts.data || !localities.data ? <Loader label="ज़िला खोज रहे हैं"/> :
      !current ? <Feedback message="ज़िला उपलब्ध नहीं है"/> :
      <Card>
        <Label variant="title">{current.name} · उत्तर प्रदेश</Label>
        {localities.data.items.map(item => <Label key={item.id}>{item.name}</Label>)}
      </Card>}
  </Page>;
}
