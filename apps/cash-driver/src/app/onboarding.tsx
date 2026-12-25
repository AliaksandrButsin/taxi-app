import { driverTheme, OnboardingScreen } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../state';

export default function Onboarding() {
  const { setOnboarded } = useDriver();
  return (
    <OnboardingScreen
      theme={driverTheme}
      slides={[
        { title: 'driver.onb1Title', body: 'driver.onb1Body' },
        { title: 'driver.onb2Title', body: 'driver.onb2Body' },
        { title: 'driver.onb3Title', body: 'driver.onb3Body' },
      ]}
      onDone={async () => {
        await setOnboarded();
        router.replace('/documents');
      }}
    />
  );
}
