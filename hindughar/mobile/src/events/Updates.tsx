import { useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { publicApi, type RootState, type Delivery } from '@hg/api-client';
import { eventCopy } from '@hg/translations';
import type { Result } from '@hg/types';
import { Page, useRoot } from '../discovery/common';
import { Button, Feedback, Card, Label, Loader } from '../ui/controls';
import { inbox, markRead, preferences, request, setMute, useDeviceData } from './client';

export function Updates() {
  const root = useRoot();
  const member = useSelector((state: RootState) => state.session.kind === 'member');
  const { data, status } = useDeviceData(inbox);
  const [onlyUnread, filter] = useState(false);
  const [limit, more] = useState(10);
  const unread = data?.filter((row) => !row.read) ?? [];
  const visible = onlyUnread ? unread : data;
  return (
    <Page>
      <Label variant="title" accessibilityLiveRegion="polite">
        {data ? unread.length + ' नई सूचनाएँ' : 'सूचनाएँ'}
      </Label>
      <Button
        variant="secondary"
        label="सूचना सेटिंग"
        onPress={() =>
          root.navigate('Main', {
            screen: 'Tabs',
            params: { screen: 'Profile', params: { screen: 'Preferences', initial: false } },
          })
        }
      />
      <Button
        variant="secondary"
        selected={onlyUnread}
        label={onlyUnread ? 'सभी सूचनाएँ दिखाएँ' : 'सिर्फ़ नई दिखाएँ'}
        onPress={() => filter(!onlyUnread)}
      />
      {status === 'error' ? (
        <Feedback
          error
          message="सूचनाएँ अपडेट नहीं हुईं"
          action={{ label: 'फिर कोशिश करें', onPress: inbox.refresh }}
        />
      ) : !data ? (
        <Loader label="सूचनाएँ आ रही हैं" />
      ) : !visible?.length ? (
        <Feedback message="कोई नई सूचना नहीं है" />
      ) : null}
      {visible?.slice(0, limit).map((row) => (
        <Notice key={row.id} row={row} />
      ))}
      {visible && visible.length > limit && (
        <Button label="और सूचनाएँ" variant="secondary" onPress={() => more(limit + 10)} />
      )}
      {member && !onlyUnread && <FamilyUpdates />}
    </Page>
  );
}

function Notice({ row }: { row: Delivery }) {
  const root = useRoot();
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState(false);
  const {
    currentData: event,
    isError,
    refetch,
  } = publicApi.useGetEventQuery(row.publicId ?? '', { skip: !row.publicId });
  const copy = event && eventCopy(event);
  const digest = row.kind === 'digest';
  async function read() {
    setBusy(true);
    warn(false);
    try {
      await markRead(row.id);
    } catch {
      warn(true);
    } finally {
      setBusy(false);
    }
  }
  function open() {
    if (!row.read) void read();
    if (row.publicId) root.navigate('Event', { publicId: row.publicId });
    else root.navigate('Main', { screen: 'Tabs', params: { screen: 'Calendar' } });
  }
  return (
    <Card>
      <Label variant="caption" tone={row.read ? 'muted' : 'primary'}>
        {row.read ? 'पढ़ी गई' : 'नई'} ·{' '}
        {digest ? 'साप्ताहिक सारांश' : row.kind === 'reminder' ? 'रिमाइंडर' : 'कार्यक्रम में बदलाव'}
      </Label>
      {event && copy ? (
        <>
          <Label variant="heading">
            {event.title} · {event.templeName}
          </Label>
          <Label tone={event.state === 'cancelled' ? 'cancelled' : 'primary'}>
            {copy.status} · {copy.date}
          </Label>
          <Label>{copy.message}</Label>
          {copy.previous && <Label tone="muted">{copy.previous}</Label>}
          <Label variant="caption" tone="muted">
            {event.source} · {copy.checked}
          </Label>
        </>
      ) : row.publicId && !isError ? (
        <Loader label="कार्यक्रम आ रहा है" />
      ) : null}
      {isError ? (
        <Feedback
          error
          message="ताज़ा विवरण नहीं मिला"
          action={{ label: 'फिर कोशिश करें', onPress: refetch }}
        />
      ) : (
        <Button
          label={row.publicId ? 'कार्यक्रम देखें' : 'कैलेंडर देखें'}
          disabled={busy}
          onPress={open}
        />
      )}
      {!row.read && <Button variant="secondary" loading={busy} label="पढ़ा हुआ मानें" onPress={read} />}
      {error && <Feedback error message="पढ़ने की स्थिति सेव नहीं हुई" />}
    </Card>
  );
}

// Never retain private invite content in the device inbox or navigation state.
function FamilyUpdates() {
  const root = useRoot();
  const [rows, setRows] = useState<Result<'familyUpdates'>['items']>();
  const [error, warn] = useState(false);
  const [attempt, retry] = useState(0);
  useFocusEffect(
    useCallback(() => {
      const controller = new AbortController();
      warn(false);
      request(
        'familyUpdates',
        {},
        (v): v is Result<'familyUpdates'> =>
          !!v &&
          typeof v === 'object' &&
          'items' in v &&
          Array.isArray(v.items) &&
          v.items.every(
            (row) =>
              row &&
              typeof row.inviteId === 'string' &&
              ['request', 'approval', 'denial'].includes(row.kind),
          ),
        controller.signal,
      )
        .then((reply) => {
          if (!controller.signal.aborted) {
            if (reply.error) warn(true);
            else setRows(reply.data.items);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) warn(true);
        });
      return () => {
        controller.abort();
        setRows(undefined);
      };
    }, [attempt]),
  );
  if (error)
    return (
      <Feedback
        error
        message="परिवार की सूचनाएँ नहीं मिलीं"
        action={{ label: 'फिर कोशिश करें', onPress: () => retry(attempt + 1) }}
      />
    );
  if (!rows?.length) return null;
  return (
    <Card>
      <Label variant="heading">परिवार की सूचनाएँ</Label>
      {rows.map((row, i) => (
        <Label key={i}>
          {
            { request: 'अनुमति का अनुरोध', approval: 'अनुमति मिली', denial: 'अनुमति नहीं मिली' }[
              row.kind
            ]
          }
        </Label>
      ))}
      <Button label="परिवार के कार्यक्रम" onPress={() => root.navigate('Access', { area: 'Family' })} />
    </Card>
  );
}

export function Preferences() {
  const { data, status } = useDeviceData(preferences);
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState(false);
  async function toggle() {
    if (!data || busy) return;
    setBusy(true);
    warn(false);
    try {
      await setMute(!data.muted);
    } catch {
      warn(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Page>
      <Label variant="title">इस फ़ोन की सूचनाएँ</Label>
      {status === 'error' ? (
        <Feedback
          error
          message="सेटिंग नहीं मिली"
          action={{ label: 'फिर कोशिश करें', onPress: preferences.refresh }}
        />
      ) : !data ? (
        <Loader label="सेटिंग आ रही है" />
      ) : (
        <Card>
          <Label accessibilityLiveRegion="polite">
            {data.muted ? 'सभी अलर्ट बंद हैं' : 'अलर्ट म्यूट नहीं हैं'}
          </Label>
          <Label>
            म्यूट करने पर मंदिरों के अलर्ट और रिमाइंडर रुकेंगे। आपकी सूची और पुरानी सूचनाएँ बनी रहेंगी।
          </Label>
          {!data.pushAvailable && (
            <Label tone="muted">इस डेमो में फ़ोन पर सूचनाएँ नहीं भेजी जातीं।</Label>
          )}
          <Button
            label={data.muted ? 'म्यूट हटाएँ' : 'सभी अलर्ट म्यूट करें'}
            loading={busy}
            onPress={toggle}
          />
          {error && <Feedback error message="सेटिंग सेव नहीं हुई। फिर कोशिश करें।" />}
        </Card>
      )}
    </Page>
  );
}
