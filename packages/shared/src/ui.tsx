import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { CashTheme } from './theme';

export function Screen({
  theme,
  children,
  scroll,
  padded = true,
}: {
  theme: CashTheme;
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
}) {
  const body = scroll ? (
    <ScrollView contentContainerStyle={[styles.scroll, padded && styles.pad]}>{children}</ScrollView>
  ) : (
    <View style={[{ flex: 1 }, padded && styles.pad]}>{children}</View>
  );
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.bg }]} edges={['top', 'left', 'right']}>
      {body}
    </SafeAreaView>
  );
}

export function Title({ theme, children }: { theme: CashTheme; children: React.ReactNode }) {
  return <Text style={[styles.title, { color: theme.ink }]}>{children}</Text>;
}

export function Subtitle({ theme, children }: { theme: CashTheme; children: React.ReactNode }) {
  return <Text style={[styles.subtitle, { color: theme.muted }]}>{children}</Text>;
}

export function Body({ theme, children }: { theme: CashTheme; children: React.ReactNode }) {
  return <Text style={[styles.body, { color: theme.ink }]}>{children}</Text>;
}

export function Button({
  theme,
  label,
  onPress,
  tone = 'primary',
  disabled,
}: {
  theme: CashTheme;
  label: string;
  onPress: () => void;
  tone?: 'primary' | 'ghost' | 'danger' | 'accent';
  disabled?: boolean;
}) {
  const backgroundColor =
    tone === 'primary'
      ? theme.primary
      : tone === 'accent'
        ? theme.accent
        : tone === 'danger'
          ? theme.danger
          : 'transparent';
  const color =
    tone === 'ghost' ? theme.ink : tone === 'accent' ? theme.primaryText : theme.primaryText;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          borderColor: tone === 'ghost' ? theme.line : backgroundColor,
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <Text style={[styles.buttonLabel, { color: tone === 'ghost' ? theme.ink : color }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  theme,
  ...props
}: TextInputProps & { theme: CashTheme }) {
  return (
    <TextInput
      placeholderTextColor={theme.muted}
      {...props}
      style={[
        styles.field,
        { color: theme.ink, borderColor: theme.line, backgroundColor: theme.bgElevated },
        props.style,
      ]}
    />
  );
}

export function Card({
  theme,
  children,
  style,
}: {
  theme: CashTheme;
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.card, { backgroundColor: theme.bgElevated, borderColor: theme.line }, style]}>
      {children}
    </View>
  );
}

export function Row({
  theme,
  title,
  subtitle,
  onPress,
  right,
}: {
  theme: CashTheme;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.row, { borderBottomColor: theme.line }]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: theme.ink }]}>{title}</Text>
        {subtitle ? <Text style={[styles.rowSub, { color: theme.muted }]}>{subtitle}</Text> : null}
      </View>
      {right}
    </Pressable>
  );
}

export function Chip({
  theme,
  label,
  active,
  onPress,
}: {
  theme: CashTheme;
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? theme.primary : theme.bgElevated,
          borderColor: active ? theme.primary : theme.line,
        },
      ]}
    >
      <Text style={{ color: active ? theme.primaryText : theme.ink, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function Stars({
  value,
  onChange,
  color,
}: {
  value: number;
  onChange?: (n: number) => void;
  color: string;
}) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable key={n} onPress={() => onChange?.(n)}>
          <Text style={{ fontSize: 32, color: n <= value ? color : '#C8C2B6' }}>★</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  pad: { padding: 20 },
  scroll: { paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, lineHeight: 22, marginBottom: 16 },
  body: { fontSize: 16, lineHeight: 22 },
  button: {
    minHeight: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    marginTop: 10,
  },
  buttonLabel: { fontSize: 16, fontWeight: '700' },
  field: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowTitle: { fontSize: 16, fontWeight: '600' },
  rowSub: { fontSize: 13, marginTop: 2 },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
