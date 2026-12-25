import { Button, driverTheme, Row, Screen, Subtitle, Title, useI18n } from '@cash/shared';
import { router } from 'expo-router';
import { useDriver } from '../state';

const keys = [
  ['license', 'driver.docsLicense'],
  ['id', 'driver.docsId'],
  ['insurance', 'driver.docsInsurance'],
  ['vehicle', 'driver.docsVehicle'],
] as const;

export default function DocumentsScreen() {
  const { t } = useI18n();
  const { docs, markDoc, finishDocs } = useDriver();
  const ready = keys.every(([key]) => docs[key]);
  return (
    <Screen theme={driverTheme} scroll>
      <Title theme={driverTheme}>{t('driver.docsTitle')}</Title>
      <Subtitle theme={driverTheme}>{t('driver.docsBody')}</Subtitle>
      {keys.map(([key, label]) => (
        <Row
          key={key}
          theme={driverTheme}
          title={t(label)}
          subtitle={docs[key] ? t('driver.docsReady') : t('driver.docsPending')}
          onPress={() => markDoc(key)}
          right={<Subtitle theme={driverTheme}>{docs[key] ? '✓' : t('driver.docsUpload')}</Subtitle>}
        />
      ))}
      <Button
        theme={driverTheme}
        label={t('common.continue')}
        disabled={!ready}
        onPress={async () => {
          await finishDocs();
          router.replace('/sign-in');
        }}
      />
    </Screen>
  );
}
