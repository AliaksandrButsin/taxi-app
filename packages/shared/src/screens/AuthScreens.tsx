import React, { useState } from 'react';
import { View } from 'react-native';
import { DEMO_SMS_CODE } from '../demoBackend';
import { useI18n } from '../i18n/I18nProvider';
import type { CashTheme } from '../theme';
import { Button, Chip, Field, Screen, Subtitle, Title } from '../ui';

function looksValid(mode: 'phone' | 'email', value: string) {
  if (mode === 'email') return /\S+@\S+\.\S+/.test(value.trim());
  return value.replace(/\D/g, '').length >= 8;
}

export function SignInScreen({
  theme,
  driver,
  onCodeSent,
}: {
  theme: CashTheme;
  driver?: boolean;
  onCodeSent: (contact: { mode: 'phone' | 'email'; value: string }) => void;
}) {
  const { t } = useI18n();
  const [mode, setMode] = useState<'phone' | 'email'>('phone');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  return (
    <Screen theme={theme}>
      <Title theme={theme}>{driver ? t('auth.driverTitle') : t('auth.title')}</Title>
      <Subtitle theme={theme}>{t('auth.subtitle')}</Subtitle>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
        <Chip theme={theme} label={t('auth.phone')} active={mode === 'phone'} onPress={() => setMode('phone')} />
        <Chip theme={theme} label={t('auth.email')} active={mode === 'email'} onPress={() => setMode('email')} />
      </View>
      <Field
        theme={theme}
        value={value}
        onChangeText={setValue}
        keyboardType={mode === 'phone' ? 'phone-pad' : 'email-address'}
        autoCapitalize="none"
        placeholder={mode === 'phone' ? t('auth.phonePlaceholder') : t('auth.emailPlaceholder')}
      />
      {error ? <Subtitle theme={theme}>{error}</Subtitle> : null}
      <Subtitle theme={theme}>{t('auth.smsStub')}</Subtitle>
      <Button
        theme={theme}
        label={t('auth.sendCode')}
        onPress={() => {
          if (!looksValid(mode, value)) {
            setError(t('auth.invalidContact'));
            return;
          }
          onCodeSent({ mode, value: value.trim() });
        }}
      />
    </Screen>
  );
}

export function VerifyScreen({
  theme,
  onVerified,
}: {
  theme: CashTheme;
  onVerified: () => void;
}) {
  const { t } = useI18n();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  return (
    <Screen theme={theme}>
      <Title theme={theme}>{t('auth.codeTitle')}</Title>
      <Subtitle theme={theme}>{t('auth.codeSubtitle')}</Subtitle>
      <Field
        theme={theme}
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        placeholder={t('auth.codePlaceholder')}
      />
      {error ? <Subtitle theme={theme}>{error}</Subtitle> : null}
      <Button
        theme={theme}
        label={t('auth.verify')}
        onPress={() => {
          if (code.trim() !== DEMO_SMS_CODE) {
            setError(t('auth.invalidCode'));
            return;
          }
          onVerified();
        }}
      />
      <Button theme={theme} tone="ghost" label={t('auth.resend')} onPress={() => setError(t('auth.smsStub'))} />
    </Screen>
  );
}
