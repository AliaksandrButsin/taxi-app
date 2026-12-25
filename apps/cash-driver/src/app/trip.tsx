import { CashMap, driverTheme, formatEur, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useDriver } from '../state';

export default function DriverTrip() {
  const { t, language } = useI18n();
  const { request, tripStatus, setTripStatus, completeTrip } = useDriver();

  useEffect(() => {
    if (!request || tripStatus === 'idle') {
      router.replace('/(tabs)');
    }
  }, [request, tripStatus]);

  if (!request || tripStatus === 'idle') {
    return null;
  }

  const heading =
    tripStatus === 'assigned' || tripStatus === 'arriving'
      ? t('driver.navigatePickup')
      : tripStatus === 'arrived'
        ? t('driver.arrived')
        : tripStatus === 'in_progress'
          ? t('trip.inProgress')
          : t('trip.complete');

  const action =
    tripStatus === 'assigned'
      ? { label: t('driver.navigatePickup'), next: () => setTripStatus('arriving') }
      : tripStatus === 'arriving'
        ? { label: t('driver.arrived'), next: () => setTripStatus('arrived') }
        : tripStatus === 'arrived'
          ? { label: t('driver.startTrip'), next: () => setTripStatus('in_progress') }
          : {
              label: t('driver.completeTrip'),
              next: async () => {
                await completeTrip(5);
                router.replace('/(tabs)');
              },
            };

  const center =
    tripStatus === 'in_progress' || tripStatus === 'completed'
      ? request.destination.coords
      : request.pickup.coords;

  return (
    <View style={{ flex: 1 }}>
      <CashMap
        center={center}
        markers={[
          { id: 'pickup', coords: request.pickup.coords, color: '#3DCFB6' },
          { id: 'dest', coords: request.destination.coords, color: '#E8A838' },
        ]}
        route={[request.pickup.coords, request.destination.coords]}
      />
      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          backgroundColor: driverTheme.mapOverlay,
          borderRadius: 22,
          padding: 16,
        }}
      >
        <Text style={{ color: driverTheme.ink, fontSize: 22, fontWeight: '800' }}>{heading}</Text>
        <Text style={{ color: driverTheme.muted, marginTop: 6 }}>
          {t('driver.passenger')}: {request.passengerName}
        </Text>
        <Text style={{ color: driverTheme.ink, marginTop: 4 }}>
          {request.pickup.name} → {request.destination.name}
        </Text>
        <Text style={{ color: driverTheme.accent, marginTop: 6, fontWeight: '800' }}>
          {formatEur(request.fareEur, language)}
        </Text>
        <Pressable
          onPress={action.next}
          style={{
            marginTop: 14,
            backgroundColor: driverTheme.accent,
            borderRadius: 16,
            padding: 16,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: driverTheme.primaryText, fontWeight: '800' }}>{action.label}</Text>
        </Pressable>
      </View>
    </View>
  );
}
