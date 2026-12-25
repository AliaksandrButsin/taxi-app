import { passengerTheme, SettingsScreen } from '@cash/shared';
import { router } from 'expo-router';

export default function Settings() {
  return <SettingsScreen theme={passengerTheme} onLanguage={() => router.push('/language')} />;
}
