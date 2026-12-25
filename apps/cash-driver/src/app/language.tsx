import { driverTheme, LanguageScreen } from '@cash/shared';
import { router } from 'expo-router';

export default function Language() {
  return <LanguageScreen theme={driverTheme} onPicked={() => router.back()} />;
}
