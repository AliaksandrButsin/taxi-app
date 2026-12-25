import {
  estimatesForRoute,
  formatEur,
  formatKm,
  formatMin,
  passengerTheme,
  RIDE_CLASSES,
  Screen,
  Title,
  Subtitle,
  Button,
  useI18n,
  type RideClassId,
} from '@cash/shared';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { usePassenger } from '../state';

const classKey: Record<RideClassId, 'ride.street' | 'ride.comfort' | 'ride.van' | 'ride.quiet'> = {
  street: 'ride.street',
  comfort: 'ride.comfort',
  van: 'ride.van',
  quiet: 'ride.quiet',
};

export default function RideOptions() {
  const { t, language } = useI18n();
  const { pickup, destination, rideClass, setRideClass, requestRide, paymentId, payments } = usePassenger();
  if (!destination) {
    router.replace('/(tabs)');
    return null;
  }
  const estimates = estimatesForRoute(pickup.coords, destination.coords);
  const payment = payments.find((p) => p.id === paymentId);

  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('ride.choose')}</Title>
      <Subtitle theme={passengerTheme}>
        {pickup.name} → {destination.name}
      </Subtitle>
      {estimates.map((estimate) => {
        const ride = RIDE_CLASSES.find((c) => c.id === estimate.classId)!;
        const active = rideClass === estimate.classId;
        return (
          <Pressable
            key={estimate.classId}
            onPress={() => setRideClass(estimate.classId)}
            style={{
              borderWidth: 2,
              borderColor: active ? passengerTheme.primary : passengerTheme.line,
              backgroundColor: passengerTheme.bgElevated,
              borderRadius: 16,
              padding: 14,
              marginBottom: 10,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: passengerTheme.ink, fontWeight: '800', fontSize: 16 }}>
                {t(classKey[estimate.classId])}
              </Text>
              <Text style={{ color: passengerTheme.ink, fontWeight: '800' }}>
                {formatEur(estimate.priceEur, language)}
              </Text>
            </View>
            <Text style={{ color: passengerTheme.muted, marginTop: 4 }}>
              {t('ride.eta', { count: estimate.etaMin })} · {t('ride.seats', { count: ride.seats })} ·{' '}
              {formatKm(estimate.distanceKm, language)} · {formatMin(estimate.durationMin)}
            </Text>
          </Pressable>
        );
      })}
      <Subtitle theme={passengerTheme}>{t('ride.estimateNote')}</Subtitle>
      <Pressable onPress={() => router.push('/payment')}>
        <Text style={{ color: passengerTheme.teal, fontWeight: '700', marginBottom: 8 }}>
          {t('pay.paidWith')}: {payment?.label}
        </Text>
      </Pressable>
      <Button
        theme={passengerTheme}
        label={t('ride.request')}
        onPress={() => {
          requestRide();
          router.replace('/trip');
        }}
      />
    </Screen>
  );
}
