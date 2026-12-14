import { inbox, useDeviceData } from '../events/client';
import { Platform, Pressable, View } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Menu from 'lucide-react-native/icons/menu';
import Bell from 'lucide-react-native/icons/bell';
import MapPin from 'lucide-react-native/icons/map-pin';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import SearchIcon from 'lucide-react-native/icons/search';
import Landmark from 'lucide-react-native/icons/landmark';
import { radius, space, touchTarget } from '@hg/design-tokens';
import { hindi } from '@hg/translations';
import { useTheme } from '../../theme';
import { Label } from '../ui/controls';
import type { HomeRoutes } from '../navigation/routes';
import { Page, useArea, useRoot } from './common';
import { Programmes } from './Programmes';

export function Feed({ navigation }: NativeStackScreenProps<HomeRoutes, 'Feed'>) {
  const { palette } = useTheme();
  const { top } = useSafeAreaInsets();
  const area = useArea();
  const root = useRoot();
  const unread = useDeviceData(inbox).data?.filter((row) => !row.read).length ?? 0;
  const hit = {
    width: touchTarget,
    height: touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  } as const;
  return (
    <View style={{ flex: 1, paddingTop: top }}>
      <Page>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: -space.md,
          }}
        >
          <Pressable
            style={hit}
            accessibilityRole="button"
            accessibilityLabel="मेन्यू खोलें"
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Menu size={22} color={palette.ink} />
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, flexShrink: 1 }}>
            <Landmark color={palette.accent} size={19} />
            <Label
              variant="title"
              style={{
                fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
                fontWeight: '700',
                flexShrink: 1,
              }}
            >
              HinduGhar
            </Label>
          </View>
          <Pressable
            style={hit}
            accessibilityRole="button"
            accessibilityLabel={'सूचनाएँ · ' + unread + ' नई'}
            onPress={() => navigation.navigate('Updates')}
          >
            <Bell size={22} color={palette.ink} />
            {unread > 0 && (
              <View
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  backgroundColor: palette.primary,
                  borderRadius: radius.pill,
                  paddingHorizontal: space.xs,
                }}
              >
                <Label variant="caption" style={{ color: palette.onPrimary }}>
                  {unread > 99 ? '99+' : unread}
                </Label>
              </View>
            )}
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => root.navigate('District')}
          style={{ flexDirection: 'row', alignItems: 'center', minHeight: touchTarget, gap: space.sm }}
        >
          <MapPin size={18} color={palette.primary} />
          <Label variant="action" style={{ flexShrink: 1 }}>
            {area.locality
              ? area.locality.name + ' · ' + area.district.name
              : area.district.name + ', उत्तर प्रदेश'}
          </Label>
          <ChevronDown color={palette.muted} size={16} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Search')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: space.md,
            backgroundColor: palette.surface,
            borderRadius: radius.card,
            borderWidth: 1,
            borderColor: palette.outline,
            paddingHorizontal: space.lg,
            paddingVertical: space.md,
            minHeight: touchTarget,
          }}
        >
          <SearchIcon size={18} color={palette.muted} />
          <Label tone="muted" style={{ flexShrink: 1 }}>
            मंदिर या मोहल्ला खोजें
          </Label>
        </Pressable>
        <Programmes home />
        <Label variant="caption" tone="muted">
          {hindi.demo}
        </Label>
      </Page>
    </View>
  );
}
