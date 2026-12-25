import {
  DEMO_PLACES,
  passengerTheme,
  Screen,
  searchPlaces,
  Title,
  Field,
  useI18n,
  type Place,
} from '@cash/shared';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text } from 'react-native';
import { usePassenger } from '../state';

export default function SearchScreen() {
  const { t } = useI18n();
  const { target, preset } = useLocalSearchParams<{ target?: string; preset?: string }>();
  const { pickup, places, setPickup, setDestination } = usePassenger();
  const [query, setQuery] = useState('');
  const catalog = useMemo(() => [...places, ...DEMO_PLACES], [places]);
  const results = searchPlaces(query, catalog);

  const choose = (place: Place) => {
    if (target === 'pickup') setPickup(place);
    else setDestination(place);
    if (target !== 'pickup') router.replace('/ride');
    else router.back();
  };

  useEffect(() => {
    if (!preset) return;
    const found = catalog.find((p) => p.id === preset);
    if (found) {
      setDestination(found);
      router.replace('/ride');
    }
  }, [preset, catalog, setDestination]);

  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>
        {target === 'pickup' ? t('search.pickupTitle') : t('search.destTitle')}
      </Title>
      <Field
        theme={passengerTheme}
        value={query}
        onChangeText={setQuery}
        placeholder={t('search.placeholder')}
      />
      {target === 'pickup' ? (
        <Pressable onPress={() => choose(pickup)} style={{ paddingVertical: 12 }}>
          <Text style={{ color: passengerTheme.teal, fontWeight: '700' }}>{t('search.useCurrent')}</Text>
        </Pressable>
      ) : null}
      {results.length === 0 ? (
        <Text style={{ color: passengerTheme.muted }}>{t('search.noResults')}</Text>
      ) : (
        results.map((place) => (
          <Pressable
            key={place.id}
            onPress={() => choose(place)}
            style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: passengerTheme.line }}
          >
            <Text style={{ color: passengerTheme.ink, fontWeight: '700' }}>{place.name}</Text>
            <Text style={{ color: passengerTheme.muted }}>{place.address}</Text>
          </Pressable>
        ))
      )}
    </Screen>
  );
}
