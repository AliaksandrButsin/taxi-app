import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CashTheme } from './theme';

export type TabIconName = 'home' | 'history' | 'account' | 'earnings';

export function TabGlyph({ name, color }: { name: TabIconName; color: string }) {
  if (name === 'home') {
    return (
      <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 9,
            borderRightWidth: 9,
            borderBottomWidth: 8,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: color,
          }}
        />
        <View style={{ width: 14, height: 10, backgroundColor: color, borderBottomLeftRadius: 2, borderBottomRightRadius: 2 }} />
      </View>
    );
  }
  if (name === 'history') {
    return (
      <View style={{ width: 22, height: 22, justifyContent: 'center', gap: 3 }}>
        <View style={{ height: 2.5, borderRadius: 2, backgroundColor: color }} />
        <View style={{ height: 2.5, width: 16, borderRadius: 2, backgroundColor: color }} />
        <View style={{ height: 2.5, borderRadius: 2, backgroundColor: color }} />
      </View>
    );
  }
  if (name === 'earnings') {
    return (
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          borderWidth: 2,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color, fontSize: 12, fontWeight: '800', lineHeight: 14 }}>€</Text>
      </View>
    );
  }
  return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'flex-end' }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color, marginBottom: 2 }} />
      <View style={{ width: 16, height: 8, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: color }} />
    </View>
  );
}

export function CashTabBar({
  theme,
  state,
  navigateToTab,
  items,
}: {
  theme: CashTheme;
  state: { index: number; routes: { key: string; name: string }[] };
  navigateToTab: (routeKey: string) => void;
  items: { name: string; label: string; icon: TabIconName }[];
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: theme.bgElevated,
        borderTopWidth: 1,
        borderTopColor: theme.line,
        paddingTop: 8,
        paddingBottom: Math.max(insets.bottom, 10),
        paddingHorizontal: 4,
      }}
    >
      {state.routes.map((route, index) => {
        const item = items.find((entry) => entry.name === route.name);
        if (!item) return null;
        const focused = state.index === index;
        const color = focused ? theme.primary : theme.muted;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={item.label}
            onPress={() => navigateToTab(route.key)}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 52, paddingHorizontal: 2 }}
          >
            <TabGlyph name={item.icon} color={color} />
            <Text
              numberOfLines={1}
              style={{
                color,
                fontSize: 12,
                lineHeight: 16,
                fontWeight: '700',
                marginTop: 4,
                textAlign: 'center',
              }}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
