import { driverTheme, VerifyScreen } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../state';

export default function Verify() {
  const { completeSignIn } = useDriver();
  return (
    <VerifyScreen
      theme={driverTheme}
      onVerified={async () => {
        await completeSignIn();
        router.replace('/(tabs)');
      }}
    />
  );
}
