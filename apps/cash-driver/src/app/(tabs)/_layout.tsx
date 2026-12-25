import { CashTabBar, driverTheme, useI18n } from '@cash/shared';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  const { t } = useI18n();
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <CashTabBar
          theme={{ ...driverTheme, primary: driverTheme.accent }}
          state={props.state}
          navigateToTab={props.navigateToTab}
          items={[
            { name: 'index', label: t('tabs.home'), icon: 'home' },
            { name: 'earnings', label: t('driver.earnings'), icon: 'earnings' },
            { name: 'history', label: t('tabs.history'), icon: 'history' },
            { name: 'account', label: t('tabs.profile'), icon: 'account' },
          ]}
        />
      )}
    >
      <Tabs.Screen name="index" options={{ title: t('tabs.home') }} />
      <Tabs.Screen name="earnings" options={{ title: t('driver.earnings') }} />
      <Tabs.Screen name="history" options={{ title: t('tabs.history') }} />
      <Tabs.Screen name="account" options={{ title: t('tabs.profile') }} />
    </Tabs>
  );
}
