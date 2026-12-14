import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSession } from '../account/session';
import { Otp } from '../account/Otp';
import { Account } from '../account/Account';
export { useSession } from '../account/session';
import { hindi } from '@hg/translations';
import { Button, Feedback, Label } from '../ui/controls';
import { destination } from './policy';
import type { RootRoutes, ProfileRoutes } from './routes';
import { Page, useRoot } from '../discovery/common';
export { CalendarList as Programme } from '../discovery/Programmes';

export { Updates } from '../events/Updates';

export function Overview({ navigation }: NativeStackScreenProps<ProfileRoutes, 'Overview'>) {
  const root = useRoot();
  const { session } = useSession();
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
      <Button variant="secondary" label="भाषा" onPress={() => root.navigate('Language')} />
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

const reasons = {
  Account: 'अपने खाते की जानकारी देखने के लिए मोबाइल की पुष्टि करें।',
  Family: 'परिवार के कार्यक्रम देखने के लिए मोबाइल की पुष्टि करें।',
  GuestRequest: 'निमंत्रण की अनुमति माँगने के लिए मोबाइल की पुष्टि करें।',
  Committee: 'समिति की सुविधाओं के लिए मोबाइल की पुष्टि करें।',
} as const;

export function Access({ route, navigation }: NativeStackScreenProps<RootRoutes, 'Access'>) {
  const { session } = useSession();
  const target = destination(route.params.area, session);
  if (target === 'SignIn')
    return (
      <Page>
        <Otp
          key={route.params.area}
          reason={reasons[route.params.area]}
          onCancel={() => navigation.goBack()}
        />
      </Page>
    );
  if (target === 'Account') return <Account onSignedOut={() => navigation.goBack()} />;
  return (
    <Page>
      <Label variant="title">{labels[target]}</Label>
      <Label tone="muted">{hindi.demo}</Label>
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
