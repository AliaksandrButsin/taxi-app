import { driverTheme, formatEur, Screen, Title, useI18n } from '@cash/shared';
import { Text, View } from 'react-native';
import { useDriver } from '../../state';

export default function DriverHistory() {
  const { t, language } = useI18n();
  const { history } = useDriver();
  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{t('driver.tripHistory')}</Title>
      {history.length === 0 ? (
        <Text style={{ color: driverTheme.muted }}>{t('driver.historyEmpty')}</Text>
      ) : (
        history.map((item) => (
          <View
            key={item.id}
            style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: driverTheme.line }}
          >
            <Text style={{ color: driverTheme.ink, fontWeight: '700' }}>
              {item.pickup} → {item.destination}
            </Text>
            <Text style={{ color: driverTheme.muted, marginTop: 4 }}>
              {item.passengerName} · {new Date(item.date).toLocaleString(language)}
            </Text>
            <Text style={{ color: driverTheme.accent, marginTop: 4, fontWeight: '700' }}>
              {formatEur(item.fareEur, language)}
              {item.rating ? ` · ${item.rating}★` : ''}
            </Text>
          </View>
        ))
      )}
    </Screen>
  );
}
