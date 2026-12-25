import { driverTheme, SignInScreen } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../state';

export default function SignIn() {
  const { startSignIn } = useDriver();
  return (
    <SignInScreen
      theme={driverTheme}
      driver
      onCodeSent={async ({ mode, value }) => {
        await startSignIn(mode, value);
        router.push('/verify');
      }}
    />
  );
}
