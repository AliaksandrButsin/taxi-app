import { passengerTheme, Row, Screen, Title, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { usePassenger } from '../../state';

export default function AccountScreen() {
  const { t } = useI18n();
  const { session } = usePassenger();
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{session.profile.name}</Title>
      <Row theme={passengerTheme} title={t('profile.title')} onPress={() => router.push('/profile')} />
      <Row theme={passengerTheme} title={t('history.title')} onPress={() => router.push('/(tabs)/history')} />
      <Row theme={passengerTheme} title={t('places.title')} onPress={() => router.push('/places')} />
      <Row theme={passengerTheme} title={t('pay.title')} onPress={() => router.push('/payment')} />
      <Row theme={passengerTheme} title={t('promo.title')} onPress={() => router.push('/promotions')} />
      <Row theme={passengerTheme} title={t('support.title')} onPress={() => router.push('/support')} />
      <Row theme={passengerTheme} title={t('settings.title')} onPress={() => router.push('/settings')} />
      <Row theme={passengerTheme} title={t('lang.title')} onPress={() => router.push('/language')} />
    </Screen>
  );
}
