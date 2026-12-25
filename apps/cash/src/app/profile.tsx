import { passengerTheme, ProfileScreen } from '@cash/shared';
import { router } from 'expo-router';
import { usePassenger } from '../state';

export default function Profile() {
  const { session, setProfileName, signOut } = usePassenger();
  return (
    <ProfileScreen
      theme={passengerTheme}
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
