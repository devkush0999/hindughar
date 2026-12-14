import { useRef, type ComponentRef, type ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { space } from '@hg/design-tokens';
import { pilotArea } from '@hg/mocks';
import type { RootState, Area } from '@hg/api-client';
import type { RootRoutes } from '../navigation/routes';
import { useTheme } from '../../theme';

export const useRoot = () => useNavigation<NativeStackNavigationProp<RootRoutes>>();
export const useArea = (): Area => useSelector((state: RootState) => state.discovery.area ?? pilotArea);

export function Page({ children }: { children: ReactNode }) {
  const { layout } = useTheme();
  const insets = useSafeAreaInsets();
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  useScrollToTop(ref);
  return (
    <ScrollView
      ref={ref}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        width: '100%',
        maxWidth: layout.maxContent,
        alignSelf: 'center',
        gap: space.lg,
        padding: layout.gutter,
        paddingBottom: layout.gutter + insets.bottom,
      }}
    >
      {children}
    </ScrollView>
  );
}
