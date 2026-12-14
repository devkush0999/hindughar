import { useState } from 'react';
import { Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { eventLink } from '@hg/api-client';
import { eventCopy, hindi } from '@hg/translations';
import type { PublicEvent } from '@hg/types';
import { Button, Feedback, Label } from '../ui/controls';
import { Overlay } from '../ui/overlay';

export function ShareEvent({ event, current }: { event: PublicEvent; current: () => Promise<boolean> }) {
  const [open, show] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<'error' | 'copied'>();
  const link = eventLink(event);
  const copy = eventCopy(event);
  const cancelled = event.state === 'cancelled';
  const message = [
    hindi.demo,
    copy.status,
    event.title + ' · ' + event.templeName,
    copy.date,
    !cancelled && event.venue,
    copy.message,
    event.source + ' · ' + copy.checked,
    link,
  ]
    .filter(Boolean)
    .join('\n');
  async function send(copyOnly: boolean) {
    if (!link || busy) return;
    setBusy(true);
    setFeedback(undefined);
    try {
      if (!(await current())) throw new Error();
      if (copyOnly) {
        if (!(await Clipboard.setStringAsync(link))) throw new Error();
        setFeedback('copied');
      } else {
        await Share.share({ message });
        show(false);
      }
    } catch {
      setFeedback('error');
    } finally {
      setBusy(false);
    }
  }
  if (!link) return <Feedback error message="साझा करने का लिंक उपलब्ध नहीं है" />;
  return (
    <>
      <Button
        variant="secondary"
        label={cancelled ? 'रद्द होने की सूचना साझा करें' : 'कार्यक्रम साझा करें'}
        onPress={() => {
          setFeedback(undefined);
          show(true);
        }}
      />
      {open && (
        <Overlay
          open
          placement="sheet"
          title="साझा करने से पहले देखें"
          onClose={() => {
            if (!busy) show(false);
          }}
        >
          <Label selectable>{message}</Label>
          <Label tone="muted">यह डेमो लिंक है। सार्वजनिक वेबसाइट पर नहीं खुलेगा।</Label>
          <Button label="साझा करें" loading={busy} onPress={() => send(false)} />
          <Button
            label="लिंक कॉपी करें"
            disabled={busy}
            variant="secondary"
            onPress={() => send(true)}
          />
          {feedback && (
            <Feedback
              error={feedback === 'error'}
              message={feedback === 'error' ? 'फिर कोशिश करें' : 'लिंक कॉपी हुआ'}
            />
          )}
        </Overlay>
      )}
    </>
  );
}
