import { useState } from 'react';
import { Overlay } from '../ui/overlay';
import { publicApi, type SavedEvent, resolveSave } from '@hg/api-client';
import { pilotClock } from '@hg/mocks';
import { eventCopy } from '@hg/translations';
import { useRoot } from '../discovery/common';
import { Button, Card, Feedback, Label, Loader } from '../ui/controls';
import { ProgrammeRow } from '../discovery/Programmes';
import { saves, preferences, useDeviceData, updateSave } from './client';
import { stamp } from './Reminder';

export function SavedEvents() {
  const root = useRoot();
  const { data: rows, status } = useDeviceData(saves);
  const [limit, more] = useState(10);
  const prefs = useDeviceData(preferences);
  return (
    <>
      <Label variant="title">मेरे कार्यक्रम</Label>
      {prefs.data?.muted ? (
        <Label>इस फ़ोन की सभी सूचनाएँ बंद हैं।</Label>
      ) : (
        <Label tone="muted">डेमो सूची · इस सत्र तक · फ़ोन पर सूचना नहीं आएगी।</Label>
      )}
      {status === 'error' ? (
        <Feedback
          error
          message="सूची अपडेट नहीं हुई"
          action={{ label: 'फिर कोशिश करें', onPress: saves.refresh }}
        />
      ) : !rows ? (
        <Loader label="सूची आ रही है" />
      ) : null}
      {rows?.length === 0 && status === 'ready' && (
        <Feedback
          message="अभी कोई कार्यक्रम सेव नहीं है"
          action={{
            label: 'कार्यक्रम खोजें',
            onPress: () => root.navigate('Main', { screen: 'Tabs', params: { screen: 'Calendar' } }),
          }}
        />
      )}
      {rows?.slice(0, limit).map((row) => (
        <SavedRow key={row.publicId} row={row} />
      ))}
      {rows && rows.length > limit && (
        <Button variant="secondary" label="और कार्यक्रम" onPress={() => more(limit + 10)} />
      )}
    </>
  );
}
function SavedRow({ row }: { row: SavedEvent }) {
  const [confirm, show] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, warn] = useState(false);
  async function remove() {
    setBusy(true);
    warn(false);
    try {
      await updateSave(row.publicId, 'delete');
    } catch {
      warn(true);
    } finally {
      setBusy(false);
    }
  }
  const {
    currentData: event,
    isError,
    refetch,
    fulfilledTimeStamp,
  } = publicApi.useGetEventQuery(row.publicId);
  const retry = (
    <Feedback
      error
      message="नई जानकारी नहीं मिली"
      action={{ label: 'फिर कोशिश करें', onPress: refetch }}
    />
  );
  if (!event) return isError ? retry : <Loader label="कार्यक्रम आ रहा है" />;
  const copy = eventCopy(event);
  const trigger = resolveSave(event, pilotClock, row.leadHours).triggerAt;
  return (
    <Card>
      <ProgrammeRow event={event} />
      <Label tone="muted" variant="caption">
        समिति की पुष्टि · {copy.checked}
      </Label>
      {isError && fulfilledTimeStamp && (
        <Label tone="muted">पिछली जाँच · {stamp(new Date(fulfilledTimeStamp).toISOString())}</Label>
      )}
      {isError ? (
        retry
      ) : (
        <Label>
          {event.state === 'cancelled'
            ? 'रिमाइंडर बंद'
            : trigger
              ? 'रिमाइंडर · ' + stamp(trigger)
              : 'सिर्फ़ सूची में सेव है'}
        </Label>
      )}
      <Button
        variant="secondary"
        label="सूची से हटाएँ"
        onPress={() => {
          warn(false);
          show(true);
        }}
      />
      {confirm && (
        <Overlay
          open
          title="सूची से हटाएँ?"
          placement="dialog"
          onClose={() => {
            if (!busy) show(false);
          }}
        >
          <Label>{event.title} और इसका रिमाइंडर हट जाएँगे। मंदिर की पसंद नहीं बदलेगी।</Label>
          {failed && <Feedback error message="हटाया नहीं जा सका। फिर कोशिश करें।" />}
          <Button loading={busy} label="हाँ, हटाएँ" onPress={remove} />
        </Overlay>
      )}
    </Card>
  );
}
