import { driverTheme, useI18n } from '@cash/shared';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabIcon({ label, color }: { label: string; color: string }) {
  return <Text style={{ color, fontSize: 16, fontWeight: '800' }}>{label}</Text>;
}

export default function TabsLayout() {
  const { t } = useI18n();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: driverTheme.accent,
        tabBarInactiveTintColor: driverTheme.muted,
        tabBarStyle: {
          backgroundColor: driverTheme.bgElevated,
          borderTopColor: driverTheme.line,
          height: 72,
          paddingBottom: 12,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ color }) => <TabIcon label="⌂" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="earnings"
        options={{
          title: t('driver.earnings'),
          tabBarIcon: ({ color }) => <TabIcon label="€" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: t('tabs.history'),
          tabBarIcon: ({ color }) => <TabIcon label="☰" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: t('tabs.profile'),
          tabBarIcon: ({ color }) => <TabIcon label="☺" color={String(color)} />,
        }}
      />
    </Tabs>
  );
}
