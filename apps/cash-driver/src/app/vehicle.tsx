import { Body, Button, driverTheme, Field, Screen, Title, useI18n } from '@cash/shared';
import { useState } from 'react';
import { View } from 'react-native';
import { useDriver } from '../state';

export default function VehicleScreen() {
  const { t } = useI18n();
  const { session, setVehicle } = useDriver();
  const [vehicle, setLocal] = useState(session.profile.vehicle);
  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{t('driver.vehicle')}</Title>
      {(
        [
          ['make', 'driver.make'],
          ['model', 'driver.model'],
          ['color', 'driver.color'],
          ['plate', 'driver.plate'],
          ['year', 'driver.year'],
        ] as const
      ).map(([key, label]) => (
        <View key={key}>
          <Body theme={driverTheme}>{t(label)}</Body>
          <Field
            theme={driverTheme}
            value={vehicle[key]}
            onChangeText={(value) => setLocal({ ...vehicle, [key]: value })}
            placeholder={t(label)}
          />
        </View>
      ))}
      <Button theme={driverTheme} label={t('common.save')} onPress={() => setVehicle(vehicle)} />
    </Screen>
  );
}
