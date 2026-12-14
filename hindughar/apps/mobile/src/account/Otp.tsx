import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { randomUUID } from 'expo-crypto';
import { indianMobile, isChallenge, maskedMobile, validOtp, type AppStore } from '@hg/api-client';
import { demoMobile, demoOtp } from '@hg/mocks';
import type { Result } from '@hg/types';
import { request } from '../events/client';
import { Button, Card, Feedback, Label, TextField } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { verify } from './session';

type Challenge = Result<'requestOtp'> & { resendAt: number; phone: string };

export function Otp({
  reason,
  reauth = false,
  onVerified,
  onCancel,
}: {
  reason: string;
  reauth?: boolean;
  onVerified?: () => void;
  onCancel?: () => void;
}) {
  const dispatch = useDispatch<AppStore['dispatch']>();
  const [phone, editPhone] = useState('');
  const [code, editCode] = useState('');
  const [challenge, setChallenge] = useState<Challenge>();
  const [clock, tick] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const [privacy, showPrivacy] = useState(false);
  const [error, warn] = useState('');
  const mounted = useRef(true);
  const locked = useRef(false);
  const attempt = useRef<{ body: string; key: string } | undefined>(undefined);
  useEffect(() => {
    mounted.current = true;
    const timer = setInterval(() => tick(Date.now()), 1000);
    return () => {
      mounted.current = false;
      clearInterval(timer);
    };
  }, []);
  const wait = challenge ? Math.max(0, Math.ceil((challenge.resendAt - clock) / 1000)) : 0;
  const expired = !!challenge && Date.parse(challenge.expiresAt) <= clock;
  async function run(action: () => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    warn('');
    try {
      await action();
    } catch {
      if (mounted.current) warn('अभी कनेक्शन नहीं हुआ। फिर कोशिश करें।');
    } finally {
      locked.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  function send() {
    const canonical = reauth ? indianMobile(demoMobile) : (challenge?.phone ?? indianMobile(phone));
    if (!canonical) {
      warn('10 अंकों का भारतीय मोबाइल नंबर लिखें।');
      return;
    }
    void run(async () => {
      const reply = await request(
        'requestOtp',
        { key: randomUUID(), body: { phone: canonical, purpose: reauth ? 'reauth' : 'login' } },
        isChallenge,
      );
      if (!mounted.current) return;
      if (reply.error) {
        const seconds = reply.error.retryAfterSeconds;
        if (seconds && challenge) setChallenge({ ...challenge, resendAt: Date.now() + seconds * 1000 });
        warn(
          reply.error.status === 429
            ? 'दुबारा कोड माँगने से पहले थोड़ा रुकें।'
            : reply.error.status === 422
              ? 'परीक्षण के लिए दिया गया मोबाइल नंबर इस्तेमाल करें।'
              : 'कोड नहीं मिला। फिर कोशिश करें।',
        );
        return;
      }
      const now = Date.now();
      setChallenge({
        ...reply.data,
        resendAt: now + reply.data.resendAfterSeconds * 1000,
        phone: canonical,
      });
      tick(now);
      editCode('');
    });
  }
  function confirm() {
    if (!challenge || !validOtp(code)) {
      warn('6 अंकों का कोड लिखें।');
      return;
    }
    if (Date.parse(challenge.expiresAt) <= Date.now()) {
      warn('कोड की समय सीमा पूरी हो गई है। नया कोड लें।');
      return;
    }
    void run(async () => {
      const body = challenge.challengeId + ':' + code;
      if (attempt.current?.body !== body) attempt.current = { body, key: randomUUID() };
      try {
        await verify(challenge.challengeId, code, attempt.current.key, dispatch, reauth, () => mounted.current);
        attempt.current = undefined;
        if (mounted.current) {
          editCode('');
          onVerified?.();
        }
      } catch (e) {
        const status = e && typeof e === 'object' && 'status' in e ? e.status : 0;
        if (mounted.current)
          warn(
            status === 429
              ? 'कई प्रयास हो चुके हैं। नया कोड लें।'
              : status === 422
                ? 'कोड गलत है या उसकी समय सीमा पूरी हो गई है।'
                : status === 401
                  ? 'सत्र की समय सीमा पूरी हो गई है। फिर साइन इन करें।'
                  : 'पुष्टि नहीं हुई। फिर कोशिश करें।',
          );
      }
    });
  }
  return (
    <>
      <Label variant="title">
        {challenge ? 'मोबाइल की पुष्टि करें' : reauth ? 'अपनी पहचान की पुष्टि करें' : 'साइन इन करें'}
      </Label>
      <Label>{reason}</Label>
      <Card>
        <Label tone="muted">स्थानीय परीक्षण · SMS नहीं आएगा</Label>
        <Label selectable>{challenge ? 'डेमो कोड · ' + demoOtp : 'डेमो मोबाइल · ' + demoMobile}</Label>
        {challenge ? (
          <>
            <Label>{maskedMobile(challenge.phone)}</Label>
            <TextField
              label="6 अंकों का कोड"
              keyboardType="number-pad"
              autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
              value={code}
              onChangeText={(value) => editCode(value.replace(/\D/g, '').slice(0, 6))}
              editable={!busy}
              maxLength={6}
            />
            {expired && <Label tone="cancelled">कोड की समय सीमा पूरी हो गई है।</Label>}
            <Button label="कोड की पुष्टि करें" loading={busy} disabled={expired} onPress={confirm} />
            <Button
              variant="secondary"
              label={wait ? 'नया कोड · ' + wait + ' सेकंड' : 'नया कोड लें'}
              disabled={busy || wait > 0}
              onPress={send}
            />
            {!reauth && (
              <Button
                variant="secondary"
                label="मोबाइल नंबर बदलें"
                disabled={busy}
                onPress={() => {
                  setChallenge(undefined);
                  editCode('');
                  warn('');
                }}
              />
            )}
          </>
        ) : (
          <>
            {!reauth && (
              <TextField
                label="+91 मोबाइल नंबर"
                autoComplete="tel-national"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={editPhone}
                editable={!busy}
              />
            )}
            <Button label="कोड लें" loading={busy} onPress={send} />
            <Button label="खाता और गोपनीयता" variant="secondary" onPress={() => showPrivacy(true)} />
          </>
        )}
        {error && <Feedback error message={error} />}
        {onCancel && <Button label="वापस जाएँ" variant="secondary" disabled={busy} onPress={onCancel} />}
      </Card>
      {privacy && (
        <Overlay open title="खाता और गोपनीयता" placement="sheet" onClose={() => showPrivacy(false)}>
          <Label>
            मोबाइल की पुष्टि के बाद आप खाते की जानकारी देख सकते हैं, साइन आउट कर सकते हैं और डेटा हटाने
            का अनुरोध कर सकते हैं।
          </Label>
        </Overlay>
      )}
    </>
  );
}
