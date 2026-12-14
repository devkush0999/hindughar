import type { NavigatorScreenParams } from '@react-navigation/native';
import type { ProtectedArea } from './policy';

export type Tabs = {
  Home: NavigatorScreenParams<HomeRoutes> | undefined;
  Calendar: NavigatorScreenParams<CalendarRoutes> | undefined;
  Saved: NavigatorScreenParams<SavedRoutes> | undefined;
  Profile: NavigatorScreenParams<ProfileRoutes> | undefined;
};
export type DrawerRoutes = { Tabs: NavigatorScreenParams<Tabs> | undefined };
export type RootRoutes = {
  Main: NavigatorScreenParams<DrawerRoutes> | undefined;
  Event: { publicId: string };
  Temple: { templeId: string };
  Invite: undefined;
  Unavailable: undefined;
  Access: { area: ProtectedArea };
  Language: undefined;
  Help: undefined;
  District: undefined;
};
export type HomeRoutes = { Feed: undefined; Search: undefined; Updates: undefined };
export type CalendarRoutes = { Programme: undefined; Filters: undefined };
export type SavedRoutes = { Library: undefined };
export type ProfileRoutes = { Overview: undefined; Preferences: undefined };
