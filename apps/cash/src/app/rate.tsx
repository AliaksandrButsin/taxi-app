import { Button, Field, passengerTheme, Screen, Stars, Subtitle, Title, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { useState } from 'react';
import { usePassenger } from '../state';

export default function RateScreen() {
  const { t } = useI18n();
  const { completeTrip, trip } = usePassenger();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  return (
    <Screen theme={passengerTheme}>
      <Title theme={passengerTheme}>{t('rate.title')}</Title>
      <Subtitle theme={passengerTheme}>{t('rate.subtitle')}</Subtitle>
      <Stars value={rating} onChange={setRating} color={passengerTheme.accent} />
      <Field
        theme={passengerTheme}
        value={comment}
        onChangeText={setComment}
        placeholder={t('rate.comment')}
        style={{ marginTop: 16 }}
      />
      <Button
        theme={passengerTheme}
        label={t('rate.submit')}
        onPress={async () => {
          const item = await completeTrip(rating, comment);
          if (item) router.replace(`/receipt/${item.id}`);
          else router.replace('/(tabs)');
        }}
      />
      <Button
        theme={passengerTheme}
        tone="ghost"
        label={t('common.skip')}
        onPress={async () => {
          await completeTrip();
          router.replace('/(tabs)/history');
        }}
      />
      {!trip ? <Subtitle theme={passengerTheme}>{t('history.title')}</Subtitle> : null}
    </Screen>
  );
}
