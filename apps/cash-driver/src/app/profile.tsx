import { driverTheme, ProfileScreen } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../state';

export default function Profile() {
  const { session, setProfileName, signOut } = useDriver();
  return (
    <ProfileScreen
      theme={driverTheme}
      name={session.profile.name}
      phone={session.profile.phone}
      email={session.profile.email}
      onChangeName={setProfileName}
      onSignOut={async () => {
        await signOut();
        router.replace('/sign-in');
      }}
    />
  );
}
