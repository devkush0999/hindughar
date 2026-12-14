import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { randomUUID } from 'expo-crypto';
import type { AppStore } from '@hg/api-client';
import type { Result } from '@hg/types';
import { Page } from '../discovery/common';
import { Button, Card, Feedback, Label, Loader } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { request } from '../events/client';
import { Otp } from './Otp';
import { profile, signOut } from './session';

type Panel = 'signOut' | 'confirm' | 'verify' | 'submit' | 'receipt';
export function Account({ onSignedOut }: { onSignedOut: () => void }) {
  const dispatch = useDispatch<AppStore['dispatch']>();
  const [account, setAccount] = useState<Result<'getProfile'>>();
  const [profileError, setProfileError] = useState(false);
  const [retry, reload] = useState(0);
  const [panel, show] = useState<Panel>();
  const [busy, setBusy] = useState(false);
  const [error, warn] = useState('');
  const [deletion, setDeletion] = useState<{ key: string; caseId?: string }>();
  useFocusEffect(
    useCallback(() => {
      let active = true;
      setProfileError(false);
      profile().then(
        (data) => {
          if (active) setAccount(data);
        },
        () => {
          if (active) setProfileError(true);
        },
      );
      return () => {
        active = false;
        setAccount(undefined);
        show(undefined);
        warn('');
      };
    }, [retry]),
  );
  function open(next?: Panel) {
    if (!busy) {
      warn('');
      show(next);
    }
  }
  async function submit() {
    if (busy || !deletion) return;
    setBusy(true);
    warn('');
    try {
      const reply = await request(
        'requestDeletion',
        { key: deletion.key, body: { confirm: true } },
        (v): v is Result<'requestDeletion'> =>
          !!v &&
          typeof v === 'object' &&
          'caseId' in v &&
          typeof v.caseId === 'string' &&
          'status' in v &&
          ['received', 'assigned', 'escalated', 'resolved', 'dismissed'].includes(String(v.status)),
      );
      if (reply.error) {
        if (reply.error.status === 403) {
          show('verify');
          return;
        }
        warn('अनुरोध दर्ज नहीं हुआ। फिर कोशिश करें।');
        return;
      }
      setDeletion({ ...deletion, caseId: reply.data.caseId });
      show('receipt');
    } catch {
      warn('कनेक्शन जाँचें और फिर कोशिश करें।');
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    if (busy) return;
    setBusy(true);
    warn('');
    try {
      await signOut(dispatch);
      onSignedOut();
    } catch {
      warn('साइन आउट नहीं हुआ। फिर कोशिश करें।');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Page>
      <Label variant="title">खाता और गोपनीयता</Label>
      {profileError ? (
        <Feedback
          error
          message="खाते की जानकारी नहीं मिली"
          action={{ label: 'फिर कोशिश करें', onPress: () => reload(retry + 1) }}
        />
      ) : account ? (
        <Card>
          <Label>सत्यापित मोबाइल</Label>
          <Label language="en">{account.maskedPhone}</Label>
        </Card>
      ) : (
        <Loader label="खाते की जानकारी आ रही है" />
      )}
      <Button variant="secondary" label="साइन आउट" onPress={() => open('signOut')} />
      <Button
        variant="secondary"
        label={deletion?.caseId ? 'डेटा हटाने का अनुरोध देखें' : 'डेटा हटाने का अनुरोध'}
        onPress={() => open(deletion?.caseId ? 'receipt' : 'confirm')}
      />
      {panel && (
        <Overlay
          open
          placement="sheet"
          title={panel === 'signOut' ? 'साइन आउट करें?' : 'डेटा हटाने का अनुरोध'}
          onClose={() => open()}
        >
          {panel === 'signOut' && (
            <>
              <Label>खाते की सुविधाएँ इस्तेमाल करने के लिए दोबारा साइन इन करना होगा।</Label>
              <Button label="साइन आउट करें" loading={busy} onPress={logout} />
            </>
          )}
          {panel === 'confirm' && (
            <>
              <Label>इस खाते का डेटा हटाने का अनुरोध दर्ज करने के लिए मोबाइल की फिर पुष्टि करें।</Label>
              <Button
                label="मोबाइल की पुष्टि करें"
                onPress={() => {
                  setDeletion({ key: randomUUID() });
                  open('verify');
                }}
              />
            </>
          )}
          {panel === 'verify' && (
            <Otp
              reauth
              reason="डेटा हटाने से पहले अपने खाते की पुष्टि करें।"
              onVerified={() => open('submit')}
            />
          )}
          {panel === 'submit' && (
            <>
              <Label>मोबाइल सत्यापित है। अनुरोध दर्ज करने के लिए पुष्टि करें।</Label>
              <Button label="अनुरोध दर्ज करें" loading={busy} onPress={submit} />
            </>
          )}
          {panel === 'receipt' && (
            <>
              <Label>डेमो अनुरोध दर्ज हुआ। समीक्षा बाकी है।</Label>
              <Label selectable>संदर्भ · {deletion?.caseId}</Label>
            </>
          )}
          {error && <Feedback error message={error} />}
        </Overlay>
      )}
    </Page>
  );
}
