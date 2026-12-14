import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { createPublicClient } from '@hg/api-client';
import { colors } from '@hg/design-tokens';
import { sampleTransport } from '@hg/mocks';
import { formatTime, hindi } from '@hg/translations';
import type { PublicEvent } from '@hg/types';

export default function App() {
  const [version, setVersion] = useState(2);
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

  return <SafeAreaProvider>
    <StatusBar style="dark" />
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.brand}>HinduGhar</Text>
        <Text style={styles.label}>अयोध्या  ·  {hindi.demo}</Text>
        <View style={styles.card} accessibilityLiveRegion="polite">
          {failed ? <Text>{hindi.error}</Text> : event?.version === version ? <>
            <Text style={styles.label}>{event.templeName} · {event.venue}</Text>
            <Text accessibilityRole="header" style={styles.title}>{event.title}</Text>
            <Text style={styles.status}>{hindi[event.state]}</Text>
            {event.state === 'cancelled' ? <Text style={styles.label}>{event.reason}</Text> :
              <Text style={styles.title}>{event.startsAt ? formatTime(event.startsAt) + ' IST' : hindi.unknown}</Text>}
          </> : <Text>…</Text>}
        </View>
        <Pressable accessibilityRole="button" style={styles.action}
          onPress={() => setVersion(current => current === 3 ? 1 : current + 1)}>
          <Text style={styles.buttonText}>अगली स्थिति देखें</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  </SafeAreaProvider>;
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 22, gap: 20 },
  brand: { color: colors.primary, fontSize: 30, fontWeight: '700' },
  label: { color: colors.ink, fontSize: 16, lineHeight: 25 },
  card: { backgroundColor: colors.surface, padding: 22, gap: 14, borderRadius: 16 },
  title: { fontWeight: '700', color: colors.ink, fontSize: 26 },
  status: { color: colors.changed, fontSize: 18 },
  action: { backgroundColor: colors.primary, padding: 16, borderRadius: 14 },
  buttonText: { textAlign: 'center', fontSize: 17, color: colors.surface }
});
