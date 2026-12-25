import { I18nProvider, passengerTheme, useI18n } from '@cash/shared';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { PassengerProvider } from '../state';

SplashScreen.preventAutoHideAsync();

function RootStack() {
  const { ready, t } = useI18n();
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: passengerTheme.bg },
          headerTintColor: passengerTheme.ink,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: passengerTheme.bg },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="verify" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="language" options={{ title: t('lang.title') }} />
        <Stack.Screen name="search" options={{ title: t('common.search') }} />
        <Stack.Screen name="ride" options={{ title: t('ride.choose') }} />
        <Stack.Screen name="trip" options={{ headerShown: false }} />
        <Stack.Screen name="rate" options={{ title: t('rate.title') }} />
        <Stack.Screen name="payment" options={{ title: t('pay.title') }} />
        <Stack.Screen name="places" options={{ title: t('places.title') }} />
        <Stack.Screen name="promotions" options={{ title: t('promo.title') }} />
        <Stack.Screen name="support" options={{ title: t('support.title') }} />
        <Stack.Screen name="settings" options={{ title: t('settings.title') }} />
        <Stack.Screen name="profile" options={{ title: t('profile.title') }} />
        <Stack.Screen name="receipt/[id]" options={{ title: t('receipt.title') }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <I18nProvider>
      <PassengerProvider>
        <RootStack />
      </PassengerProvider>
    </I18nProvider>
  );
}
