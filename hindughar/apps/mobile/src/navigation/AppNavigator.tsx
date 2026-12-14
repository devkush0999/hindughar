import { useContext, useEffect, useMemo, useState } from 'react';
import { Linking } from 'react-native';
import {
  DarkTheme, DefaultTheme, NavigationContainer, useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerToggleButton,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import House from 'lucide-react-native/icons/house';
import CalendarDays from 'lucide-react-native/icons/calendar-days';
import Bookmark from 'lucide-react-native/icons/bookmark';
import UserRound from 'lucide-react-native/icons/user-round';
import { touchTarget } from '@hg/design-tokens';
import { useTheme } from '../../theme';
import { Label } from '../ui/controls';
import { EventDetail } from './EventDetail';
import { linkQueue, type Session } from './policy';
import type { RootRoutes, DrawerRoutes, Tabs, HomeRoutes, CalendarRoutes, SavedRoutes, ProfileRoutes } from './routes';
import {
  Access, Feed, Invite, Library, Note, Overview, Programme, Search, SessionContext,
  Temple, Updates, useRoot,
} from './screens';

const Root = createNativeStackNavigator<RootRoutes>();
const Drawer = createDrawerNavigator<DrawerRoutes>();
const Tab = createBottomTabNavigator<Tabs>();
const Home = createNativeStackNavigator<HomeRoutes>();
const Calendar = createNativeStackNavigator<CalendarRoutes>();
const Saved = createNativeStackNavigator<SavedRoutes>();
const Profile = createNativeStackNavigator<ProfileRoutes>();

const menu = () => <DrawerToggleButton/>;
const common = {headerBackTitle:'वापस', headerShadowVisible:false};

function HomeStack() {
  return <Home.Navigator screenOptions={common}>
    <Home.Screen name="Feed" component={Feed} options={{title:'HinduGhar',headerLeft:menu}}/>
    <Home.Screen name="Search" component={Search} options={{title:'मंदिर खोजें'}}/>
    <Home.Screen name="Updates" component={Updates} options={{title:'सूचनाएँ'}}/>
  </Home.Navigator>;
}

function CalendarStack() {
  return <Calendar.Navigator screenOptions={common}>
    <Calendar.Screen name="Programme" component={Programme} options={{title:'कार्यक्रम',headerLeft:menu}}/>
    <Calendar.Screen name="Filters" options={{title:'फ़िल्टर',presentation:'modal'}}>
      {() => <Note message="अयोध्या · सभी मंदिर"/>}
    </Calendar.Screen>
  </Calendar.Navigator>;
}

function SavedStack() {
  return <Saved.Navigator screenOptions={common}>
    <Saved.Screen name="Library" component={Library} options={{title:'मेरी सूची',headerLeft:menu}}/>
  </Saved.Navigator>;
}

function ProfileStack() {
  return <Profile.Navigator screenOptions={common}>
    <Profile.Screen name="Overview" component={Overview} options={{title:'प्रोफ़ाइल',headerLeft:menu}}/>
    <Profile.Screen name="Preferences" options={{title:'सूचना सेटिंग'}}>
      {() => <Note message="इस डेमो में रिमाइंडर बंद हैं।"/>}
    </Profile.Screen>
  </Profile.Navigator>;
}

const tabIcons = {Home:House, Calendar:CalendarDays, Saved:Bookmark, Profile:UserRound};

function MainTabs() {
  const {palette, text} = useTheme();
  return <Tab.Navigator backBehavior="history" screenOptions={({route}) => ({
    headerShown:false, tabBarHideOnKeyboard:true,
    tabBarActiveTintColor:palette.primary, tabBarInactiveTintColor:palette.muted,
    tabBarLabelStyle:text('caption'), tabBarItemStyle:{minHeight:touchTarget},
    tabBarIcon:({color}) => {
      const Icon = tabIcons[route.name];
      return <Icon size={22} color={color} accessible={false}/>;
    },
  })}>
    <Tab.Screen name="Home" component={HomeStack} options={{title:'घर'}}/>
    <Tab.Screen name="Calendar" component={CalendarStack} options={{title:'कार्यक्रम'}}/>
    <Tab.Screen name="Saved" component={SavedStack} options={{title:'मेरी सूची'}}/>
    <Tab.Screen name="Profile" component={ProfileStack} options={{title:'प्रोफ़ाइल'}}/>
  </Tab.Navigator>;
}

function DrawerMenu(props: DrawerContentComponentProps) {
  const root = useRoot();
  const {session} = useContext(SessionContext);
  const closeThen = (go: () => void) => () => {
    props.navigation.closeDrawer();
    go();
  };
  return <DrawerContentScrollView {...props}>
    <Label variant="heading" tone="primary">HinduGhar</Label>
    <DrawerItem label={session.kind === 'guest' ? 'साइन इन करें' : 'मेरा खाता'}
      onPress={closeThen(() => root.navigate('Access',{area:'Account'}))}/>
    <DrawerItem label="परिवार के कार्यक्रम"
      onPress={closeThen(() => root.navigate('Access',{area:'Family'}))}/>
    <DrawerItem label={session.kind === 'member' && session.committee === 'active' ? 'समिति का पटल' : 'समिति की मान्यता'}
      onPress={closeThen(() => root.navigate('Access',{area:'Committee'}))}/>
    <DrawerItem label="भाषा" onPress={closeThen(() => root.navigate('Language'))}/>
    <DrawerItem label="सहायता" onPress={closeThen(() => root.navigate('Help'))}/>
  </DrawerContentScrollView>;
}

function MainDrawer() {
  return <Drawer.Navigator drawerContent={props => <DrawerMenu {...props}/>}
    screenOptions={{headerShown:false,drawerPosition:'left'}}>
    <Drawer.Screen name="Tabs" component={MainTabs}/>
  </Drawer.Navigator>;
}

export function AppNavigator() {
  const { mode, palette } = useTheme();
  const base = mode === 'dark' ? DarkTheme : DefaultTheme;
  const [session, change] = useState<Session>({kind:'guest'});
  const navigation = useNavigationContainerRef<RootRoutes>();
  const links = useMemo(() => linkQueue(target => {
    switch (target.screen) {
      case 'Event': navigation.navigate('Event',{publicId:target.publicId}); break;
      case 'Home': navigation.resetRoot({index:0,routes:[{name:'Main'}]}); break;
      case 'Invite': navigation.navigate('Invite'); break;
      case 'Unavailable': navigation.navigate('Unavailable'); break;
    }
  }), [navigation]);

  useEffect(() => {
    let active = true;
    const subscription = Linking.addEventListener('url', ({url}) => links.receive(url));
    void Linking.getInitialURL().then(url => { if (active) links.receive(url ?? null,true); }).catch(() => {});
    return () => {active = false; subscription.remove();};
  }, [links]);

  return <SessionContext.Provider value={{session,change}}>
    <NavigationContainer ref={navigation} onReady={links.ready} theme={{
      ...base, colors:{...base.colors, primary:palette.primary, background:palette.paper,
        card:palette.surface, text:palette.ink, border:palette.outline, notification:palette.cancelled},
    }}>
      <Root.Navigator screenOptions={common}>
        <Root.Screen name="Main" component={MainDrawer} options={{headerShown:false}}/>
        <Root.Screen name="Event" component={EventDetail} getId={({params}) => params.publicId} options={{title:'कार्यक्रम'}}/>
        <Root.Screen name="Temple" component={Temple} getId={({params}) => params.templeId} options={{title:'मंदिर'}}/>
        <Root.Screen name="Access" component={Access} getId={({params}) => params.area} options={{title:'प्रवेश'}}/>
        <Root.Screen name="Invite" component={Invite} options={{title:'निजी निमंत्रण'}}/>
        <Root.Screen name="Unavailable" options={{title:'सूचना'}}>
          {() => <Note message="यह लिंक उपलब्ध नहीं है।"/>}
        </Root.Screen>
        <Root.Screen name="Help" options={{title:'सहायता'}}>
          {() => <Note message="सेवा निःशुल्क है। कार्यक्रम का समय मंदिर समिति तय करती है।"/>}
        </Root.Screen>
        <Root.Group screenOptions={{presentation:'modal'}}>
          <Root.Screen name="Language" options={{title:'भाषा'}}>
            {() => <Note message="हिन्दी · इस समय उपलब्ध भाषा"/>}
          </Root.Screen>
          <Root.Screen name="District" options={{title:'ज़िला चुनें'}}>
            {() => <Note message="अयोध्या · उत्तर प्रदेश"/>}
          </Root.Screen>
        </Root.Group>
      </Root.Navigator>
    </NavigationContainer>
  </SessionContext.Provider>;
}
