import { driverTheme, SettingsScreen } from '@cash/shared';
import { router } from 'expo-router';

export default function Settings() {
  return <SettingsScreen theme={driverTheme} onLanguage={() => router.push('/language')} />;
}
