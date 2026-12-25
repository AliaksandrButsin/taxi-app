import { OnboardingScreen, passengerTheme } from '@cash/shared';
import { router } from 'expo-router';
import { usePassenger } from '../state';

export default function Onboarding() {
  const { setOnboarded } = usePassenger();
  return (
    <OnboardingScreen
      theme={passengerTheme}
      slides={[
        { title: 'onboarding.p1Title', body: 'onboarding.p1Body' },
        { title: 'onboarding.p2Title', body: 'onboarding.p2Body' },
        { title: 'onboarding.p3Title', body: 'onboarding.p3Body' },
      ]}
      onDone={async () => {
        await setOnboarded();
        router.replace('/sign-in');
      }}
    />
  );
}
