import { Button, passengerTheme, Row, Screen, Subtitle, Title, useI18n } from '@cash/shared';
import { usePassenger } from '../state';

export default function PaymentScreen() {
  const { t } = useI18n();
  const { payments, paymentId, setPaymentId } = usePassenger();
  return (
    <Screen theme={passengerTheme} scroll>
      <Title theme={passengerTheme}>{t('pay.title')}</Title>
      <Subtitle theme={passengerTheme}>{t('pay.cardHint')}</Subtitle>
      {payments.map((method) => (
        <Row
          key={method.id}
          theme={passengerTheme}
          title={method.kind === 'cash' ? t('pay.cash') : t('pay.cardStub')}
          subtitle={method.last4 ? `•••• ${method.last4}` : t('pay.default')}
          onPress={() => setPaymentId(method.id)}
          right={paymentId === method.id ? <Subtitle theme={passengerTheme}>●</Subtitle> : null}
        />
      ))}
      <Button theme={passengerTheme} tone="ghost" label={t('pay.addCard')} onPress={() => undefined} />
    </Screen>
  );
}
