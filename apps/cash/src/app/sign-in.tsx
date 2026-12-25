import { SignInScreen, passengerTheme } from '@cash/shared';
import { router } from 'expo-router';
import { usePassenger } from '../state';

export default function SignIn() {
  const { startSignIn } = usePassenger();
  return (
    <SignInScreen
      theme={passengerTheme}
      onCodeSent={async ({ mode, value }) => {
        await startSignIn(mode, value);
        router.push('/verify');
      }}
    />
  );
}
