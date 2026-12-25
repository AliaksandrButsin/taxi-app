import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useI18n } from '../i18n/I18nProvider';
import { LANGUAGES } from '../i18n/languages';
import type { CashTheme } from '../theme';
import { Field, Screen, Subtitle, Title } from '../ui';

export function LanguageScreen({
  theme,
  onPicked,
}: {
  theme: CashTheme;
  onPicked?: () => void;
}) {
  const { t, language, setLanguage } = useI18n();
  const [query, setQuery] = useState('');
  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (item) =>
        item.nativeName.toLowerCase().includes(q) ||
        item.englishName.toLowerCase().includes(q) ||
        item.code.includes(q),
    );
  }, [query]);

  return (
    <Screen theme={theme} padded={false}>
      <View style={{ padding: 20, paddingBottom: 8 }}>
        <Title theme={theme}>{t('lang.title')}</Title>
        <Subtitle theme={theme}>{t('lang.subtitle')}</Subtitle>
        <Field
          theme={theme}
          value={query}
          onChangeText={setQuery}
          placeholder={t('lang.search')}
        />
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => {
          const active = item.code === language;
          return (
            <Pressable
              onPress={async () => {
                await setLanguage(item.code);
                onPicked?.();
              }}
              style={{
                paddingHorizontal: 20,
                paddingVertical: 14,
                backgroundColor: active ? theme.accentSoft : 'transparent',
                borderBottomWidth: 1,
                borderBottomColor: theme.line,
              }}
            >
              <Text style={{ color: theme.ink, fontSize: 17, fontWeight: '700' }}>{item.nativeName}</Text>
              <Text style={{ color: theme.muted, marginTop: 2 }}>{item.englishName}</Text>
            </Pressable>
          );
        }}
      />
    </Screen>
  );
}
