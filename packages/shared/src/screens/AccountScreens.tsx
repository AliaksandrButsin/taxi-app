import React, { useState } from 'react';
import { Switch, View } from 'react-native';
import { useI18n } from '../i18n/I18nProvider';
import { LANGUAGES } from '../i18n/languages';
import type { CashTheme } from '../theme';
import { Body, Button, Card, Field, Row, Screen, Subtitle, Title } from '../ui';

export function SupportScreen({ theme }: { theme: CashTheme }) {
  const { t } = useI18n();
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <Screen theme={theme} scroll>
      <Title theme={theme}>{t('support.title')}</Title>
      <Subtitle theme={theme}>{t('support.body')}</Subtitle>
      <Field theme={theme} value={topic} onChangeText={setTopic} placeholder={t('support.topic')} />
      <Field
        theme={theme}
        value={message}
        onChangeText={setMessage}
        placeholder={t('support.message')}
        multiline
        style={{ minHeight: 110, textAlignVertical: 'top' }}
      />
      <Button
        theme={theme}
        label={t('support.send')}
        onPress={() => {
          if (topic.trim() && message.trim()) setSent(true);
        }}
      />
      {sent ? <Subtitle theme={theme}>{t('support.sent')}</Subtitle> : null}
      <Card theme={theme} style={{ marginTop: 16 }}>
        <Body theme={theme}>{t('support.faqRides')}</Body>
        <Subtitle theme={theme}>{t('support.faqRidesAnswer')}</Subtitle>
        <Body theme={theme}>{t('support.faqPay')}</Body>
        <Subtitle theme={theme}>{t('support.faqPayAnswer')}</Subtitle>
      </Card>
    </Screen>
  );
}

export function ProfileScreen({
  theme,
  name,
  phone,
  email,
  onChangeName,
  onSignOut,
}: {
  theme: CashTheme;
  name: string;
  phone?: string;
  email?: string;
  onChangeName: (name: string) => void;
  onSignOut: () => void;
}) {
  const { t } = useI18n();
  const [draft, setDraft] = useState(name);
  return (
    <Screen theme={theme} scroll>
      <Title theme={theme}>{t('profile.title')}</Title>
      <Field theme={theme} value={draft} onChangeText={setDraft} placeholder={t('profile.name')} />
      <Button theme={theme} label={t('common.save')} onPress={() => onChangeName(draft.trim() || name)} />
      <Card theme={theme} style={{ marginTop: 16 }}>
        <Row theme={theme} title={t('profile.phone')} subtitle={phone || '—'} />
        <Row theme={theme} title={t('profile.email')} subtitle={email || '—'} />
      </Card>
      <Button theme={theme} tone="ghost" label={t('common.signOut')} onPress={onSignOut} />
    </Screen>
  );
}

export function SettingsScreen({
  theme,
  onLanguage,
}: {
  theme: CashTheme;
  onLanguage: () => void;
}) {
  const { t, language } = useI18n();
  const [notifications, setNotifications] = useState(true);
  const current = LANGUAGES.find((l) => l.code === language);
  return (
    <Screen theme={theme} scroll>
      <Title theme={theme}>{t('settings.title')}</Title>
      <Row
        theme={theme}
        title={t('settings.language')}
        subtitle={current?.nativeName}
        onPress={onLanguage}
      />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14 }}>
        <Body theme={theme}>{t('settings.notifications')}</Body>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>
      <Row theme={theme} title={t('settings.location')} subtitle={t('error.location')} />
      <Card theme={theme} style={{ marginTop: 12 }}>
        <Body theme={theme}>{t('settings.about')}</Body>
        <Subtitle theme={theme}>{t('settings.aboutBody')}</Subtitle>
        <Subtitle theme={theme}>{t('settings.demoBackend')}</Subtitle>
      </Card>
    </Screen>
  );
}
