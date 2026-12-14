import { createContext, useContext, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@hg/design-tokens';
import { revisions } from '@hg/mocks';
import { hindi } from '@hg/translations';
import { useTheme } from '../../theme';
import { Button, Card, Feedback, Label, TextField } from '../ui/controls';
import { EventCard } from '../ui/event';
import { destination, type Session } from './policy';
import type { RootRoutes, HomeRoutes, CalendarRoutes, ProfileRoutes } from './routes';

export const SessionContext = createContext<{ session: Session; change: (value: Session) => void }>({
  session:{kind:'guest'}, change:() => {},
});
export const useRoot = () => useNavigation<NativeStackNavigationProp<RootRoutes>>();
const sample = revisions[1]!;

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

function ProgrammeLink() {
  const navigation = useRoot();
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
  const match = (sample.templeName+' anand').includes(query.trim().toLowerCase());
  return <Page>
    <TextField label="मंदिर का नाम" value={query} onChangeText={setQuery} maxLength={80}/>
    {match ? <Button label={sample.templeName} onPress={() => root.navigate('Temple',{templeId:sample.templeId})}/>
      : <Feedback message="मंदिर नहीं मिला" action={{label:'खोज हटाएँ', onPress:() => setQuery('')}}/>}
  </Page>;
}

export function Temple({route}: NativeStackScreenProps<RootRoutes,'Temple'>) {
  return <Page>{route.params.templeId === sample.templeId ?
    <><Label variant="title">{sample.templeName}</Label><ProgrammeLink/></> :
    <Feedback message={hindi.error}/>}</Page>;
}

export function Updates() {
  const root = useRoot();
  return <Page><Button label={sample.title+' · '+hindi.changed}
    onPress={() => root.navigate('Event',{publicId:sample.publicId})}/></Page>;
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
  const {session, change} = useContext(SessionContext);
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
  const {session, change} = useContext(SessionContext);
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
