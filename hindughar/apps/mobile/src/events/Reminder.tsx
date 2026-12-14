import { useEffect, useRef, useState } from 'react';
import { AppState, Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { leads, resolveSave, type Lead } from '@hg/api-client';
import { pilotClock } from '@hg/mocks';
import type { PublicEvent } from '@hg/types';
import { Button, Feedback, Label } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { useRoot } from '../discovery/common';
import { updateSave, useSaves, preferences, useDeviceData } from './client';

const formatter = new Intl.DateTimeFormat('hi-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'long',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});
export const stamp = (time: string) => formatter.format(new Date(time)) + ' IST';
type Panel = 'choose' | 'blocked' | 'done' | 'quiet' | 'delete';
const titles = {
  choose: 'कब याद दिलाएँ?',
  blocked: 'नोटिफ़िकेशन बंद हैं',
  done: 'कार्यक्रम सेव हुआ',
  quiet: 'रिमाइंडर हटाएँ?',
  delete: 'सूची से हटाएँ?',
};

async function askPermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('events', {
      name: 'कार्यक्रम',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const status = await Notifications.getPermissionsAsync();
  if (status.granted || !status.canAskAgain) return status.granted;
  return (await Notifications.requestPermissionsAsync()).granted;
}

export function Reminder({ event, current }: { event: PublicEvent; current: () => Promise<boolean> }) {
  const root = useRoot();
  const muted = useDeviceData(preferences).data?.muted;
  const saved = useSaves().find((row) => row.publicId === event.publicId);
  const cancelled = event.state === 'cancelled';
  const trigger = resolveSave(event, pilotClock, saved?.leadHours).triggerAt;
  const options = leads.map((lead) => ({ lead, time: resolveSave(event, pilotClock, lead).triggerAt }));
  const first = options.find((o) => o.time)?.lead;
  const [panel, show] = useState<Panel>();
  const [lead, pick] = useState<Lead>();
  const [error, warn] = useState('');
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  function open(next?: Panel) {
    if (lock.current) return;
    warn('');
    if (next === 'choose') pick(trigger ? saved?.leadHours : first);
    show(next);
  }
  useEffect(() => {
    if (panel !== 'blocked') return;
    let active = true;
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active')
        Notifications.getPermissionsAsync()
          .then((status) => {
            if (active && status.granted) {
              warn('');
              show('choose');
            }
          })
          .catch(() => {
            if (active) warn('अनुमति की जाँच फिर करें');
          });
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, [panel]);

  async function save(choice: Lead | 'quiet' | 'delete') {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    warn('');
    try {
      if (typeof choice === 'number' && !(await askPermission())) {
        show('blocked');
        return;
      }
      if (choice !== 'delete' && !(await current())) throw new Error();
      await updateSave(event.publicId, choice);
      show(choice === 'delete' ? undefined : 'done');
    } catch {
      warn('बदलाव सेव नहीं हुआ। फिर कोशिश करें।');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <>
      {muted && !cancelled && <Label tone="muted">सूचना सेटिंग में सभी अलर्ट बंद हैं।</Label>}
      {!cancelled && (
        <>
          {saved && (
            <Label accessibilityLiveRegion="polite">
              {trigger ? 'रिमाइंडर · ' + stamp(trigger) : 'सूची में सेव है · रिमाइंडर बंद'}
            </Label>
          )}
          {first ? (
            <Button label={trigger ? 'रिमाइंडर बदलें' : 'याद दिलाएँ'} onPress={() => open('choose')} />
          ) : (
            <Label tone="muted">
              {event.startsAt ? 'रिमाइंडर का समय निकल गया है' : 'समय तय होने के बाद रिमाइंडर लगा सकेंगे'}
            </Label>
          )}
          {!saved && (
            <Button
              label="सिर्फ़ सूची में सेव करें"
              loading={busy}
              variant="secondary"
              onPress={() => save('quiet')}
            />
          )}
          {trigger && (
            <Button label="रिमाइंडर हटाएँ" variant="secondary" onPress={() => open('quiet')} />
          )}
        </>
      )}
      {saved && <Button label="सूची से हटाएँ" variant="secondary" onPress={() => open('delete')} />}
      {!panel && !!error && <Feedback error message={error} />}
      {panel && (
        <Overlay open title={titles[panel]} placement="sheet" onClose={() => open()}>
          <Label>
            {event.title} · {event.templeName}
          </Label>
          {panel === 'choose' && event.startsAt && <Label>कार्यक्रम · {stamp(event.startsAt)}</Label>}
          {panel === 'choose' && (
            <>
              {options.map(({ lead: value, time }) => (
                <Button
                  key={value}
                  disabled={!time || busy}
                  selected={lead === value}
                  variant={lead === value ? 'primary' : 'secondary'}
                  label={
                    (value === 1 ? '1 घंटा' : value === 24 ? '1 दिन' : '2 दिन') +
                    ' पहले · ' +
                    (time ? stamp(time) : 'समय निकल गया')
                  }
                  onPress={() => pick(value)}
                />
              ))}
              <Label tone="muted">
                फ़ोन पर सूचना के लिए अनुमति चाहिए। डेमो में सूचना नहीं भेजी जाएगी।
              </Label>
              <Button
                label="रिमाइंडर सेव करें"
                loading={busy}
                disabled={!lead}
                onPress={() => lead && save(lead)}
              />
            </>
          )}
          {panel === 'blocked' && (
            <>
              <Label>सेटिंग में अनुमति देकर वापस आएँ और अपना समय पक्का करें।</Label>
              <Button
                label="फ़ोन की सेटिंग खोलें"
                onPress={() => Linking.openSettings().catch(() => warn('सेटिंग नहीं खुली'))}
              />
              <Button
                label="अनुमति फिर जाँचें"
                disabled={busy}
                variant="secondary"
                onPress={() => lead && save(lead)}
              />
              <Button
                label="बिना रिमाइंडर सेव करें"
                loading={busy}
                variant="secondary"
                onPress={() => (trigger ? open('quiet') : save('quiet'))}
              />
            </>
          )}
          {panel === 'done' && (
            <>
              <Label>
                {trigger
                  ? 'डेमो रिमाइंडर · ' + stamp(trigger) + ' · सूचना नहीं भेजी जाएगी'
                  : 'सिर्फ़ सूची में सेव है। सूचना नहीं आएगी।'}
              </Label>
              <Button
                label="मेरे कार्यक्रम देखें"
                onPress={() => {
                  open();
                  root.navigate('Main', { screen: 'Tabs', params: { screen: 'Saved' } });
                }}
              />
              {trigger && (
                <>
                  <Button label="समय बदलें" variant="secondary" onPress={() => open('choose')} />
                  <Button label="रिमाइंडर हटाएँ" variant="secondary" onPress={() => open('quiet')} />
                </>
              )}
            </>
          )}
          {(panel === 'quiet' || panel === 'delete') && (
            <>
              <Label>
                {panel === 'quiet'
                  ? 'कार्यक्रम सूची में रहेगा।'
                  : 'कार्यक्रम और इसका रिमाइंडर दोनों हट जाएँगे।'}
              </Label>
              <Button label="हाँ, हटाएँ" loading={busy} onPress={() => save(panel)} />
            </>
          )}
          {!!error && <Feedback error message={error} />}
        </Overlay>
      )}
    </>
  );
}
