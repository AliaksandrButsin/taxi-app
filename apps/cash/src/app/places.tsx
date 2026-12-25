import {
  Button,
  DEMO_PLACES,
  Field,
  passengerTheme,
  Row,
  Screen,
  Title,
  useI18n,
} from '@cash/shared';
import { useState } from 'react';
import { Text } from 'react-native';
import { usePassenger } from '../state';

export default function PlacesScreen() {
  const { t } = useI18n();
  const { places, addSavedPlace, setDestination } = usePassenger();
  const [name, setName] = useState('');
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('places.title')}</Title>
      {places.length === 0 ? <Text style={{ color: passengerTheme.muted }}>{t('places.empty')}</Text> : null}
      {places.map((place) => (
        <Row
          key={place.id}
          theme={passengerTheme}
          title={place.name}
          subtitle={place.address}
          onPress={() => setDestination(place)}
        />
      ))}
      <Field theme={passengerTheme} value={name} onChangeText={setName} placeholder={t('places.name')} />
      <Button
        theme={passengerTheme}
        label={t('places.add')}
        onPress={async () => {
          if (!name.trim()) return;
          const base = DEMO_PLACES[places.length % DEMO_PLACES.length];
          await addSavedPlace({
            ...base,
            id: `saved-${Date.now()}`,
            name: name.trim(),
            kind: 'saved',
          });
          setName('');
        }}
      />
    </Screen>
  );
}
