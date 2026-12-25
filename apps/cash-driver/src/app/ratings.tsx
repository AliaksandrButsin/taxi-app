import { Card, driverTheme, Screen, Subtitle, Title, useI18n } from '@cash/shared';
import { Text } from 'react-native';
import { useDriver } from '../state';

export default function RatingsScreen() {
  const { t } = useI18n();
  const { session, history } = useDriver();
  const rated = history.filter((item) => item.rating);
  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{t('driver.ratings')}</Title>
      <Card theme={driverTheme}>
        <Subtitle theme={driverTheme}>{t('driver.average')}</Subtitle>
        <Text style={{ color: driverTheme.ink, fontSize: 36, fontWeight: '800' }}>
          {session.profile.rating.toFixed(2)} ★
        </Text>
      </Card>
      {rated.map((item) => (
        <Card key={item.id} theme={driverTheme}>
          <Text style={{ color: driverTheme.ink, fontWeight: '700' }}>{item.passengerName}</Text>
          <Subtitle theme={driverTheme}>
            {item.rating}★ · {item.pickup} → {item.destination}
          </Subtitle>
        </Card>
      ))}
    </Screen>
  );
}
