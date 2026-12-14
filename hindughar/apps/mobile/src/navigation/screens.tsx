import { useDispatch, useSelector } from 'react-redux';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { publicApi, sessionActions, areaQuery, type RootState, type Session } from '@hg/api-client';
import { hindi } from '@hg/translations';
import { Button, Card, Feedback, Label, Loader } from '../ui/controls';
import { destination } from './policy';
import type { RootRoutes, ProfileRoutes } from './routes';
import { Page, useRoot, useArea } from '../discovery/common';
export { CalendarList as Programme } from '../discovery/Programmes';

export function useSession() {
  const session = useSelector((state: RootState) => state.session);
  const dispatch = useDispatch();
  return {
    session,
    change: (next: Session) =>
      dispatch(next.kind === 'guest' ? sessionActions.ended() : sessionActions.changed(next)),
  };
}
export function Updates() {
  const root = useRoot();
  const { currentData, isError } = publicApi.useListEventsQuery(areaQuery(useArea()));
  const rows = currentData?.items.filter((row) => row.state !== 'confirmed');
  return (
    <Page>
      {isError ? (
        <Feedback error message={hindi.error} />
      ) : !rows ? (
        <Loader label="सूचनाएँ आ रही हैं" />
      ) : rows.length ? (
        rows.map((row) => (
          <Button
            key={row.publicId}
            label={row.title + ' · ' + hindi[row.state]}
            onPress={() => root.navigate('Event', { publicId: row.publicId })}
          />
        ))
      ) : (
        <Feedback message="कोई नई सूचना नहीं है" />
      )}
    </Page>
  );
}

export function Overview({ navigation }: NativeStackScreenProps<ProfileRoutes, 'Overview'>) {
  const root = useRoot();
  const { session, change } = useSession();
  return (
    <Page>
      <Button
        label={session.kind === 'guest' ? 'साइन इन करें' : 'मेरा खाता'}
        onPress={() => root.navigate('Access', { area: 'Account' })}
      />
      <Button
        variant="secondary"
        label="सूचना सेटिंग"
        onPress={() => navigation.navigate('Preferences')}
      />
      <Button
        variant="secondary"
        label="परिवार के कार्यक्रम"
        onPress={() => root.navigate('Access', { area: 'Family' })}
      />
      {session.kind === 'member' && (
        <Button variant="secondary" label="साइन आउट" onPress={() => change({ kind: 'guest' })} />
      )}
    </Page>
  );
}

export function Invite() {
  const root = useRoot();
  return (
    <Page>
      <Label variant="title">निजी निमंत्रण</Label>
      <Label>जानकारी देखने के लिए अनुमति चाहिए।</Label>
      <Button
        label="अनुमति का अनुरोध"
        onPress={() => root.navigate('Access', { area: 'GuestRequest' })}
      />
    </Page>
  );
}

const labels = {
  Family: 'परिवार के कार्यक्रम',
  Account: 'मेरा खाता',
  Committee: 'समिति का सूचना पटल',
  Apply: 'समिति की मान्यता के लिए आवेदन',
  Pending: 'समिति की पुष्टि बाकी है',
  Denied: 'इस समिति का प्रवेश रोका गया है',
  GuestRequest: 'अनुमति मिलने तक निमंत्रण निजी रहेगा।',
} as const;

export function Access({ route }: NativeStackScreenProps<RootRoutes, 'Access'>) {
  const { session, change } = useSession();
  const target = destination(route.params.area, session);
  if (target === 'SignIn')
    return (
      <Page>
        <Label variant="title">साइन इन करें</Label>
        <Label>इस सुविधा के लिए मोबाइल नंबर की पुष्टि ज़रूरी है।</Label>
        {__DEV__ ? (
          <Card>
            <Label>{hindi.demo} · स्थानीय परीक्षण</Label>
            <Button label="डेमो सदस्य" onPress={() => change({ kind: 'member', committee: 'none' })} />
            <Button
              variant="secondary"
              label="डेमो समिति"
              onPress={() => change({ kind: 'member', committee: 'active' })}
            />
          </Card>
        ) : (
          <Label>साइन इन अभी उपलब्ध नहीं है।</Label>
        )}
      </Page>
    );
  return (
    <Page>
      <Label variant="title">{labels[target]}</Label>
      <Label tone="muted">{hindi.demo}</Label>
      <Button variant="secondary" label="साइन आउट" onPress={() => change({ kind: 'guest' })} />
    </Page>
  );
}

export function Note({ message }: { message: string }) {
  return (
    <Page>
      <Feedback message={message} />
    </Page>
  );
}
