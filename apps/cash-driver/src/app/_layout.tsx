import { driverTheme, I18nProvider, useI18n } from '@cash/shared';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { DriverProvider } from '../state';

SplashScreen.preventAutoHideAsync();

function RootStack() {
  const { ready, t } = useI18n();
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: driverTheme.bg },
          headerTintColor: driverTheme.ink,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: driverTheme.bg },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="documents" options={{ title: t('driver.docsTitle') }} />
        <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        <Stack.Screen name="verify" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="trip" options={{ headerShown: false }} />
        <Stack.Screen name="language" options={{ title: t('lang.title') }} />
        <Stack.Screen name="support" options={{ title: t('support.title') }} />
        <Stack.Screen name="settings" options={{ title: t('settings.title') }} />
        <Stack.Screen name="profile" options={{ title: t('profile.title') }} />
        <Stack.Screen name="vehicle" options={{ title: t('driver.vehicle') }} />
        <Stack.Screen name="ratings" options={{ title: t('driver.ratings') }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <I18nProvider>
      <DriverProvider>
        <RootStack />
      </DriverProvider>
    </I18nProvider>
  );
}
