import { CashMap, driverTheme, formatEur, useDeviceLocation, useI18n } from '@cash/shared';
import { router, useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useDriver } from '../../state';

export default function DriverHome() {
  const { t, language } = useI18n();
  const location = useDeviceLocation();
  const { online, goOnline, goOffline, request, offerRequest, acceptRequest, declineRequest, tripStatus } =
    useDriver();
  const focused = useIsFocused();

  useEffect(() => {
    if (!online || request || tripStatus !== 'idle') return;
    const id = setTimeout(() => offerRequest(), 2800);
    return () => clearTimeout(id);
  }, [online, request, tripStatus, offerRequest]);

  useEffect(() => {
    if (tripStatus !== 'idle' && request) router.push('/trip');
  }, [tripStatus, request]);

  return (
    <View style={{ flex: 1, backgroundColor: driverTheme.bg, overflow: 'hidden' }}>
      {focused ? (
        <CashMap
          center={location.coords}
          markers={[{ id: 'me', coords: location.coords, color: '#E8A838' }]}
        />
      ) : null}
      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          zIndex: 2,
          backgroundColor: driverTheme.mapOverlay,
          borderRadius: 22,
          padding: 16,
        }}
      >
        <Text style={{ color: driverTheme.ink, fontSize: 20, fontWeight: '800' }}>
          {online ? t('driver.online') : t('driver.offline')}
        </Text>
        <Text style={{ color: driverTheme.muted, marginVertical: 8 }}>
          {online ? t('driver.waiting') : t('driver.goOnline')}
        </Text>
        <Pressable
          onPress={online ? goOffline : goOnline}
          style={{
            backgroundColor: online ? driverTheme.bgElevated : driverTheme.accent,
            borderRadius: 16,
            padding: 16,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: online ? driverTheme.ink : driverTheme.primaryText, fontWeight: '800' }}>
            {online ? t('driver.goOffline') : t('driver.goOnline')}
          </Text>
        </Pressable>
      </View>
      {request && tripStatus === 'idle' ? (
        <View
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            top: 56,
            zIndex: 3,
            backgroundColor: driverTheme.bgElevated,
            borderRadius: 20,
            padding: 16,
          }}
        >
          <Text style={{ color: driverTheme.accent, fontWeight: '800' }}>{t('driver.incoming')}</Text>
          <Text style={{ color: driverTheme.ink, fontSize: 18, fontWeight: '800', marginTop: 6 }}>
            {request.passengerName} · {request.passengerRating.toFixed(2)}
          </Text>
          <Text style={{ color: driverTheme.muted, marginTop: 4 }}>
            {request.pickup.name} → {request.destination.name}
          </Text>
          <Text style={{ color: driverTheme.ink, marginTop: 6, fontWeight: '700' }}>
            {formatEur(request.fareEur, language)} · {request.etaMin} min
          </Text>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
            <Pressable
              onPress={declineRequest}
              style={{ flex: 1, padding: 14, borderRadius: 14, backgroundColor: driverTheme.bg, alignItems: 'center' }}
            >
              <Text style={{ color: driverTheme.ink, fontWeight: '700' }}>{t('driver.decline')}</Text>
            </Pressable>
            <Pressable
              onPress={acceptRequest}
              style={{ flex: 1, padding: 14, borderRadius: 14, backgroundColor: driverTheme.accent, alignItems: 'center' }}
            >
              <Text style={{ color: driverTheme.primaryText, fontWeight: '800' }}>{t('driver.accept')}</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}
