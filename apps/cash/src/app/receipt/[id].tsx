import { formatEur, formatKm, formatMin, passengerTheme, Row, Screen, Title, useI18n } from '@cash/shared';
import { useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { usePassenger } from '../../state';

export default function ReceiptScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, language } = useI18n();
  const { history } = usePassenger();
  const item = history.find((entry) => entry.id === id);
  if (!item) {
    return (
      <Screen theme={passengerTheme}>
        <Title theme={passengerTheme}>{t('receipt.title')}</Title>
        <Text style={{ color: passengerTheme.muted }}>{t('history.empty')}</Text>
      </Screen>
    );
  }
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('receipt.title')}</Title>
      <Row theme={passengerTheme} title={t('home.pickup')} subtitle={item.pickup} />
      <Row theme={passengerTheme} title={t('home.destination')} subtitle={item.destination} />
      <Row theme={passengerTheme} title={t('receipt.fare')} subtitle={formatEur(item.priceEur, language)} />
      <Row theme={passengerTheme} title={t('receipt.distance')} subtitle={formatKm(item.distanceKm, language)} />
      <Row theme={passengerTheme} title={t('receipt.duration')} subtitle={formatMin(item.durationMin)} />
      <Row theme={passengerTheme} title={t('receipt.method')} subtitle={item.paymentLabel} />
      <Row
        theme={passengerTheme}
        title={t('receipt.date')}
        subtitle={new Date(item.date).toLocaleString(language)}
      />
      <Row theme={passengerTheme} title={t('driver.passenger')} subtitle={item.driverName} />
    </Screen>
  );
}
