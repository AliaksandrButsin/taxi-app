import { VerifyScreen, passengerTheme } from '@cash/shared';
import { router } from 'expo-router';
import { usePassenger } from '../state';

export default function Verify() {
  const { completeSignIn } = usePassenger();
  return (
    <VerifyScreen
      theme={passengerTheme}
      onVerified={async () => {
        await completeSignIn();
        router.replace('/(tabs)');
      }}
    />
  );
}
