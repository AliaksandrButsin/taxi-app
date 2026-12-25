import { formatEur, passengerTheme, Screen, Title, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { usePassenger } from '../../state';

export default function HistoryScreen() {
  const { t, language } = useI18n();
  const { history } = usePassenger();
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('history.title')}</Title>
      {history.length === 0 ? (
        <Text style={{ color: passengerTheme.muted }}>{t('history.empty')}</Text>
      ) : (
        history.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(`/receipt/${item.id}`)}
            style={{
              paddingVertical: 14,
              borderBottomWidth: 1,
              borderBottomColor: passengerTheme.line,
            }}
          >
            <Text style={{ color: passengerTheme.ink, fontWeight: '700' }}>
              {item.pickup} → {item.destination}
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
              <Text style={{ color: passengerTheme.muted }}>{new Date(item.date).toLocaleString(language)}</Text>
              <Text style={{ color: passengerTheme.ink, fontWeight: '700' }}>{formatEur(item.priceEur, language)}</Text>
            </View>
          </Pressable>
        ))
      )}
    </Screen>
  );
}
