import {
  CashMap,
  formatEur,
  interpolate,
  passengerTheme,
  useI18n,
} from '@cash/shared';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { assignIfMatching, usePassenger } from '../state';

export default function TripScreen() {
  const { t, language } = useI18n();
  const { trip, advanceTrip, cancelTrip } = usePassenger();

  useEffect(() => {
    if (!trip) {
      router.replace('/(tabs)');
      return;
    }
    if (trip.status === 'matching') {
      const id = setTimeout(() => advanceTrip(assignIfMatching(trip)), 2200);
      return () => clearTimeout(id);
    }
    if (trip.status === 'assigned') {
      const id = setTimeout(() => advanceTrip({ ...trip, status: 'arriving' }), 1600);
      return () => clearTimeout(id);
    }
    if (trip.status === 'arriving') {
      const id = setTimeout(() => advanceTrip({ ...trip, status: 'arrived' }), 3500);
      return () => clearTimeout(id);
    }
    if (trip.status === 'arrived') {
      const id = setTimeout(
        () => advanceTrip({ ...trip, status: 'in_progress', startedAt: Date.now() }),
        2200,
      );
      return () => clearTimeout(id);
    }
    if (trip.status === 'in_progress') {
      const id = setTimeout(() => advanceTrip({ ...trip, status: 'completed' }), 5000);
      return () => clearTimeout(id);
    }
    if (trip.status === 'completed') {
      router.replace('/rate');
    }
  }, [trip, advanceTrip]);

  if (!trip) return null;

  const driverPos = trip.driver
    ? trip.status === 'in_progress' || trip.status === 'completed'
      ? interpolate(trip.pickup.coords, trip.destination.coords, trip.status === 'completed' ? 1 : 0.55)
      : interpolate(trip.driver.coords, trip.pickup.coords, trip.status === 'arrived' ? 1 : 0.45)
    : trip.pickup.coords;

  const title =
    trip.status === 'matching'
      ? t('trip.matching')
      : trip.status === 'assigned'
        ? t('trip.assigned')
        : trip.status === 'arriving'
          ? t('trip.arriving')
          : trip.status === 'arrived'
            ? t('trip.arrived')
            : trip.status === 'in_progress'
              ? t('trip.inProgress')
              : t('trip.complete');

  return (
    <View style={{ flex: 1 }}>
      <CashMap
        center={driverPos}
        markers={[
          { id: 'pickup', coords: trip.pickup.coords, color: '#1F6F6A' },
          { id: 'dest', coords: trip.destination.coords, color: '#C9842A' },
          ...(trip.driver ? [{ id: 'driver', coords: driverPos, color: '#122A3A' }] : []),
        ]}
        route={[trip.pickup.coords, trip.destination.coords]}
      />
      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          backgroundColor: passengerTheme.mapOverlay,
          borderRadius: 22,
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: '800', color: passengerTheme.ink }}>{title}</Text>
        {trip.status === 'matching' ? (
          <Text style={{ color: passengerTheme.muted, marginTop: 6 }}>{t('trip.matchingBody')}</Text>
        ) : null}
        {trip.driver ? (
          <View style={{ marginTop: 10 }}>
            <Text style={{ color: passengerTheme.ink, fontWeight: '700' }}>
              {trip.driver.name} · {trip.driver.rating.toFixed(2)}
            </Text>
            <Text style={{ color: passengerTheme.muted }}>
              {trip.driver.vehicle} · {t('trip.plate')} {trip.driver.plate}
            </Text>
            <Text style={{ color: passengerTheme.ink, marginTop: 6, fontWeight: '700' }}>
              {formatEur(trip.estimate.priceEur, language)}
            </Text>
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <Pressable
            onPress={() => {
              cancelTrip();
              router.replace('/(tabs)');
            }}
          >
            <Text style={{ color: passengerTheme.danger, fontWeight: '700' }}>{t('trip.cancelRide')}</Text>
          </Pressable>
          <Text style={{ color: passengerTheme.teal, fontWeight: '700' }}>{t('trip.callStub')}</Text>
        </View>
      </View>
    </View>
  );
}
