import { driverTheme, Row, Screen, Title, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../../state';

export default function DriverAccount() {
  const { t } = useI18n();
  const { session } = useDriver();
  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{session.profile.name}</Title>
      <Row theme={driverTheme} title={t('profile.title')} onPress={() => router.push('/profile')} />
      <Row theme={driverTheme} title={t('driver.vehicle')} onPress={() => router.push('/vehicle')} />
      <Row theme={driverTheme} title={t('driver.ratings')} onPress={() => router.push('/ratings')} />
      <Row theme={driverTheme} title={t('driver.earnings')} onPress={() => router.push('/(tabs)/earnings')} />
      <Row theme={driverTheme} title={t('support.title')} onPress={() => router.push('/support')} />
      <Row theme={driverTheme} title={t('settings.title')} onPress={() => router.push('/settings')} />
      <Row theme={driverTheme} title={t('lang.title')} onPress={() => router.push('/language')} />
    </Screen>
  );
}
