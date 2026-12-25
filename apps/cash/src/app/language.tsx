import { LanguageScreen, passengerTheme } from '@cash/shared';
import { router } from 'expo-router';

export default function Language() {
  return <LanguageScreen theme={passengerTheme} onPicked={() => router.back()} />;
}
