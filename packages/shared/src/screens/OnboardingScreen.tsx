import React, { useState } from 'react';
import { View } from 'react-native';
import { useI18n } from '../i18n/I18nProvider';
import type { MessageKey } from '../i18n/en';
import type { CashTheme } from '../theme';
import { Button, Screen, Subtitle, Title } from '../ui';

export function OnboardingScreen({
  theme,
  slides,
  onDone,
}: {
  theme: CashTheme;
  slides: { title: MessageKey; body: MessageKey }[];
  onDone: () => void;
}) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const last = index === slides.length - 1;

  return (
    <Screen theme={theme}>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <View
          style={{
            width: 84,
            height: 84,
            borderRadius: 42,
            backgroundColor: theme.accent,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <Title theme={{ ...theme, ink: '#122A3A' }}>{theme.name === 'Cash' ? 'C' : 'D'}</Title>
        </View>
        <Title theme={theme}>{t(slide.title)}</Title>
        <Subtitle theme={theme}>{t(slide.body)}</Subtitle>
      </View>
      <Button
        theme={theme}
        label={last ? t('onboarding.getStarted') : t('common.next')}
        onPress={() => (last ? onDone() : setIndex(index + 1))}
      />
      {!last ? <Button theme={theme} tone="ghost" label={t('common.skip')} onPress={onDone} /> : null}
    </Screen>
  );
}
