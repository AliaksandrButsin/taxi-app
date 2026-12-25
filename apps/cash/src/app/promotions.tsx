import { Button, Field, passengerTheme, Screen, Subtitle, Title, useI18n } from '@cash/shared';
import { useState } from 'react';

export default function PromotionsScreen() {
  const { t } = useI18n();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('promo.title')}</Title>
      <Subtitle theme={passengerTheme}>{t('promo.body')}</Subtitle>
      <Field theme={passengerTheme} value={code} onChangeText={setCode} placeholder={t('promo.code')} />
      <Button
        theme={passengerTheme}
        label={t('promo.apply')}
        onPress={() => {
          if (code.trim()) setApplied(true);
        }}
      />
      {applied ? <Subtitle theme={passengerTheme}>{t('promo.applied')}</Subtitle> : null}
    </Screen>
  );
}
