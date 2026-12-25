import { driverTheme, useI18n } from '@cash/shared';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useDriver } from '../state';

export default function SplashGate() {
  const { ready: i18nReady } = useI18n();
  const { ready, session } = useDriver();
  if (!i18nReady || !ready) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: driverTheme.bg }}>
        <ActivityIndicator color={driverTheme.accent} />
      </View>
    );
  }
  if (!session.onboarded) return <Redirect href="/onboarding" />;
  if (!session.docsDone) return <Redirect href="/documents" />;
  if (!session.signedIn) return <Redirect href="/sign-in" />;
  return <Redirect href="/(tabs)" />;
}
