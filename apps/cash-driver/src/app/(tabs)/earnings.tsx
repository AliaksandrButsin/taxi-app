import { Card, driverTheme, formatEur, Screen, Subtitle, Title, useI18n } from '@cash/shared';
import { Text } from 'react-native';
import { useDriver } from '../../state';

export default function EarningsScreen() {
  const { t, language } = useI18n();
  const { history } = useDriver();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const weekAgo = Date.now() - 7 * 86400000;
  const today = history.filter((item) => new Date(item.date).getTime() >= startOfToday.getTime());
  const week = history.filter((item) => new Date(item.date).getTime() >= weekAgo);
  const sum = (items: typeof history) => items.reduce((acc, item) => acc + item.fareEur, 0);

  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{t('driver.earnings')}</Title>
      <Card theme={driverTheme}>
        <Subtitle theme={driverTheme}>{t('driver.today')}</Subtitle>
        <Text style={{ color: driverTheme.ink, fontSize: 32, fontWeight: '800' }}>
          {formatEur(sum(today), language)}
        </Text>
        <Subtitle theme={driverTheme}>
          {t('driver.trips')}: {today.length}
        </Subtitle>
      </Card>
      <Card theme={driverTheme}>
        <Subtitle theme={driverTheme}>{t('driver.week')}</Subtitle>
        <Text style={{ color: driverTheme.ink, fontSize: 32, fontWeight: '800' }}>
          {formatEur(sum(week), language)}
        </Text>
        <Subtitle theme={driverTheme}>
          {t('driver.trips')}: {week.length} · {t('driver.onlineHours')}:{' '}
          {new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(12.5)}
        </Subtitle>
      </Card>
    </Screen>
  );
}
