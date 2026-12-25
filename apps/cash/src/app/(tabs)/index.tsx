import {
  CashMap,
  DEFAULT_PICKUP,
  passengerTheme,
  useDeviceLocation,
  useI18n,
} from '@cash/shared';
import { router, useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { usePassenger } from '../../state';

export default function HomeMap() {
  const { t } = useI18n();
  const { pickup, destination, setPickup, places } = usePassenger();
  const location = useDeviceLocation();
  const focused = useIsFocused();

  useEffect(() => {
    if (location.fromDevice) {
      setPickup({
        ...DEFAULT_PICKUP,
        coords: location.coords,
        address: t('search.useCurrent'),
      });
    }
  }, [location.fromDevice, location.coords, setPickup, t]);

  return (
    <View style={{ flex: 1, backgroundColor: passengerTheme.bg, overflow: 'hidden' }}>
      {focused ? (
        <CashMap
          center={pickup.coords}
          markers={[
            { id: 'me', coords: pickup.coords, color: '#1F6F6A' },
            ...(destination ? [{ id: 'dest', coords: destination.coords, color: '#C9842A' }] : []),
          ]}
          route={destination ? [pickup.coords, destination.coords] : undefined}
        />
      ) : null}
      <View style={{ position: 'absolute', top: 56, left: 16, right: 16, flexDirection: 'row', gap: 8, zIndex: 2 }}>
        {places.slice(0, 2).map((place) => (
          <Pressable
            key={place.id}
            onPress={() => router.push({ pathname: '/search', params: { target: 'destination', preset: place.id } })}
            style={{
              backgroundColor: passengerTheme.bgElevated,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 999,
            }}
          >
            <Text style={{ color: passengerTheme.ink, fontWeight: '700' }}>{place.name}</Text>
          </Pressable>
        ))}
      </View>
      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          zIndex: 2,
          backgroundColor: passengerTheme.mapOverlay,
          borderRadius: 22,
          padding: 16,
        }}
      >
        <Pressable onPress={() => router.push({ pathname: '/search', params: { target: 'pickup' } })}>
          <Text style={{ color: passengerTheme.muted }}>{t('home.pickup')}</Text>
          <Text style={{ color: passengerTheme.ink, fontSize: 16, fontWeight: '700', marginBottom: 10 }}>
            {pickup.name}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => router.push({ pathname: '/search', params: { target: 'destination' } })}
          style={{
            backgroundColor: passengerTheme.primary,
            borderRadius: 16,
            padding: 16,
          }}
        >
          <Text style={{ color: passengerTheme.primaryText, fontSize: 18, fontWeight: '800' }}>
            {destination ? destination.name : t('home.whereTo')}
          </Text>
        </Pressable>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
          <Pressable onPress={() => router.push('/places')}>
            <Text style={{ color: passengerTheme.teal, fontWeight: '700' }}>{t('places.title')}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/promotions')}>
            <Text style={{ color: passengerTheme.teal, fontWeight: '700' }}>{t('promo.title')}</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/payment')}>
            <Text style={{ color: passengerTheme.teal, fontWeight: '700' }}>{t('pay.title')}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
