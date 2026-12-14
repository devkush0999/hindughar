import { useState, useEffect } from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import Clock from 'lucide-react-native/icons/clock';
import CircleX from 'lucide-react-native/icons/circle-x';
import { elevation, icons, radius, space, statusTone, touchTarget } from '@hg/design-tokens';
import { sampleTransport } from '@hg/mocks';
import { createPublicClient } from '@hg/api-client';
import type { PublicEvent } from '@hg/types';
import { formatTime, hindi } from '@hg/translations';
import { useTheme } from './theme';

const stateIcons = { confirmed: CircleCheck, changed: Clock, cancelled: CircleX };

export default function App() {
  const [version, select] = useState(2);
  const { palette, layout, mode, text } = useTheme();
  const [event, setEvent] = useState<PublicEvent>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    setFailed(false);
    createPublicClient(sampleTransport(version)).getEvent('A100')
      .then(value => { if (active) setEvent(value); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [version]);

  if (!event || event.version !== version) {
    return <View style={{ flex: 1, backgroundColor: palette.paper, justifyContent: 'center' }}>
      <Text style={{ ...text('body'), color: palette.ink }}>{failed ? hindi.error : '…'}</Text>
    </View>;
  }
  const tone = statusTone(event.state, palette);
  const Icon = stateIcons[event.state];
  const active = event.state !== 'cancelled';

  return <SafeAreaProvider>
    <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.paper }}>
      <ScrollView contentContainerStyle={{
        width: '100%', maxWidth: layout.maxContent, alignSelf: 'center',
        padding: layout.gutter, gap: space.xl,
      }}>
        <Text style={{ ...text('heading'), fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
          fontWeight: '700', color: palette.primary }}>HinduGhar</Text>
        <Text style={{ ...text('body'), color: palette.muted }}>अयोध्या · {hindi.demo}</Text>
        <View accessibilityLiveRegion="polite" style={{
          backgroundColor: palette.surface, padding: space.xl, gap: space.md, borderRadius: radius.card,
          borderWidth: 1, borderColor: palette.outline, shadowColor: palette.shadow,
          shadowOffset: { width: elevation.x, height: elevation.y }, shadowRadius: elevation.blur,
          shadowOpacity: elevation.opacity, elevation: elevation.android,
        }}>
          <Text style={{ ...text('body'), color: palette.muted }}>{event.templeName} · {event.venue}</Text>
          <Text accessibilityRole="header" style={{ ...text('title'), color: palette.ink }}>{event.title}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start',
            backgroundColor: tone.backgroundColor, borderRadius: radius.control, gap: space.sm,
            paddingVertical: space.sm, paddingHorizontal: space.md, maxWidth: '100%' }}>
            <Icon {...icons} color={tone.color} accessible={false} />
            <Text style={{ ...text('action'), color: tone.color, flexShrink: 1 }}>{hindi[event.state]}</Text>
          </View>
          {active && event.startsAt ?
            <Text style={{ ...text('heading','en'), color: palette.ink, fontVariant: ['tabular-nums'] }}>
              {formatTime(event.startsAt)} IST
            </Text> :
            <Text style={{ ...text('body'), color: palette.ink }}>{active ? hindi.unknown : event.reason}</Text>}
          {event.state === 'changed' && event.previousStart &&
            <Text style={{ ...text('body'), color: palette.muted }}>पहले {formatTime(event.previousStart)} IST था</Text>}
        </View>
        <Pressable accessibilityRole="button" onPress={() => select(version === 3 ? 1 : version + 1)}
          style={({pressed}) => ({
            minHeight: touchTarget, padding: space.md, alignItems: 'center', justifyContent: 'center',
            flexDirection: 'row', gap: space.sm, backgroundColor: palette.primary,
            borderRadius: radius.control, opacity: pressed ? 0.85 : 1,
          })}>
          <Text style={{ ...text('action'), color: palette.onPrimary, flexShrink: 1 }}>अगली स्थिति देखें</Text>
          <ArrowRight {...icons} color={palette.onPrimary} accessible={false} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  </SafeAreaProvider>;
}
