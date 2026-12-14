import { useRef, useState } from 'react';
import { randomUUID } from 'expo-crypto';
import { reportCheck } from '@hg/api-client';
import type { Body, PublicEvent, Result } from '@hg/types';
import { Button, Feedback, Label, TextField } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { request } from './client';

type Category = Body<'reportIssue'>['category'];
const categories = { time: 'समय', place: 'स्थान', other: 'अन्य' };
function received(value: unknown): value is Result<'reportIssue'> {
  return (
    !!value &&
    typeof value === 'object' &&
    'caseId' in value &&
    typeof value.caseId === 'string' &&
    /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value.caseId) &&
    'status' in value &&
    value.status === 'received'
  );
}

export function Report({ event }: { event: PublicEvent }) {
  const [open, show] = useState(false);
  return (
    <>
      <Button variant="secondary" label="गलत जानकारी बताएँ" onPress={() => show(true)} />
      {open && <ReportForm event={event} close={() => show(false)} />}
    </>
  );
}
function ReportForm({ event, close }: { event: PublicEvent; close: () => void }) {
  const [category, pick] = useState<Category>();
  const [details, edit] = useState('');
  const [receipt, setReceipt] = useState('');
  const [error, warn] = useState('');
  const [busy, setBusy] = useState(false);
  const retry = useRef<{ payload: string; key: string } | null>(null);
  const lock = useRef(false);
  const [attempted, setAttempted] = useState(false);
  const check = reportCheck(details);
  async function submit() {
    setAttempted(true);
    if (lock.current || !category || check.error) return;
    lock.current = true;
    setBusy(true);
    warn('');
    try {
      const body = {
        publicId: event.publicId,
        observedVersion: event.version,
        details: check.text,
        category,
      };
      const payload = JSON.stringify(body);
      if (retry.current?.payload !== payload) retry.current = { payload, key: randomUUID() };
      const reply = await request('reportIssue', { body, key: retry.current.key }, received);
      if (reply.error) {
        warn(
          reply.error.status === 409
            ? 'सूचना बदली है। नया विवरण देखें।'
            : 'रिपोर्ट नहीं भेजी गई। फिर कोशिश करें।',
        );
        return;
      }
      retry.current = null;
      edit('');
      setReceipt(reply.data.caseId);
    } catch {
      warn('कनेक्शन जाँचें और फिर कोशिश करें।');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return (
    <Overlay
      open
      placement="sheet"
      title={receipt ? 'रिपोर्ट मिली' : 'क्या ग़लत है?'}
      onClose={() => {
        if (!lock.current) close();
      }}
    >
      <Label>
        {event.title} · संशोधन {event.version}
      </Label>
      {receipt ? (
        <>
          <Label selectable>डेमो संदर्भ · {receipt}</Label>
          <Label>समीक्षा बाकी है। सार्वजनिक सूचना में कोई बदलाव नहीं हुआ है।</Label>
        </>
      ) : (
        <>
          <Label tone="muted">डेमो रिपोर्ट · एक कारण चुनें। फ़ोन नंबर या निजी जानकारी न लिखें।</Label>
          {(Object.keys(categories) as Category[]).map((c) => (
            <Button
              key={c}
              disabled={busy}
              selected={category === c}
              label={categories[c]}
              variant={category === c ? 'primary' : 'secondary'}
              onPress={() => pick(c)}
            />
          ))}
          {attempted && !category && <Feedback error message="एक कारण चुनें" />}
          <TextField
            label="सही जानकारी लिखें"
            multiline
            editable={!busy}
            value={details}
            onChangeText={edit}
            error={attempted || details ? check.error : ''}
            hint={check.count + ' / 180 अक्षर'}
          />
          {!!error && <Feedback error message={error} />}
          <Button
            label="रिपोर्ट भेजें"
            loading={busy}

            onPress={submit}
          />
        </>
      )}
    </Overlay>
  );
}
