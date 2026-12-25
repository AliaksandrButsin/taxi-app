import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { estimateFare, estimatesForRoute, RIDE_CLASSES } from './pricing';
import { haversineKm } from './geo';
import { canTransition, nextPassengerStatus } from './tripMachine';
import { DEMO_SMS_CODE, createPassengerTrip, assignDemoDriver } from './demoBackend';
import { LANGUAGE_CODES } from './i18n/languages';
import { translate } from './i18n/catalog';
import { loadAllLocales } from './i18n/loadLocales';
import { en } from './i18n/en';
import { DEMO_PLACES } from './places';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

describe('pricing', () => {
  it('returns a fare above the minimum for a city trip', () => {
    const fare = estimateFare(DEMO_PLACES[2].coords, DEMO_PLACES[0].coords, 'street');
    assert.ok(fare.priceEur >= 5.5);
    assert.ok(fare.distanceKm > 0);
    assert.equal(fare.classId, 'street');
  });

  it('prices comfort above street for the same route', () => {
    const estimates = estimatesForRoute(DEMO_PLACES[1].coords, DEMO_PLACES[3].coords);
    assert.equal(estimates.length, RIDE_CLASSES.length);
    const street = estimates.find((e) => e.classId === 'street')!;
    const comfort = estimates.find((e) => e.classId === 'comfort')!;
    assert.ok(comfort.priceEur > street.priceEur);
  });
});

describe('geo', () => {
  it('computes a plausible Warsaw distance', () => {
    const km = haversineKm(DEMO_PLACES[2].coords, DEMO_PLACES[3].coords);
    assert.ok(km > 5 && km < 15);
  });
});

describe('trip machine', () => {
  it('advances passenger statuses in order', () => {
    assert.equal(nextPassengerStatus('matching'), 'assigned');
    assert.equal(canTransition('matching', 'assigned'), true);
    assert.equal(canTransition('matching', 'completed'), false);
    assert.equal(canTransition('in_progress', 'cancelled'), true);
  });
});

describe('demo backend', () => {
  it('uses a stub SMS code and assigns a driver', () => {
    assert.equal(DEMO_SMS_CODE, '123456');
    const trip = createPassengerTrip({
      pickup: DEMO_PLACES[1],
      destination: DEMO_PLACES[4],
      rideClass: 'quiet',
      paymentMethodId: 'cash',
    });
    const assigned = assignDemoDriver(trip);
    assert.equal(assigned.status, 'assigned');
    assert.ok(assigned.driver);
  });
});

describe('i18n', () => {
  it('includes English, Russian, and a wide European set', () => {
    assert.ok(LANGUAGE_CODES.includes('en'));
    assert.ok(LANGUAGE_CODES.includes('ru'));
    assert.ok(LANGUAGE_CODES.includes('pl'));
    assert.ok(LANGUAGE_CODES.length >= 40);
  });

  it('interpolates variables', () => {
    assert.equal(translate('en', 'ride.seats', { count: 4 }), '4 seats');
  });

  it('ships a locale file for every listed language with every key', () => {
    loadAllLocales();
    const dir = join(process.cwd(), 'src/i18n/locales');
    const files = readdirSync(dir).filter((name) => name.endsWith('.json'));
    assert.equal(files.length, LANGUAGE_CODES.length);
    for (const code of LANGUAGE_CODES) {
      const messages = JSON.parse(readFileSync(join(dir, `${code}.json`), 'utf8')) as Record<string, string>;
      for (const key of Object.keys(en)) {
        assert.equal(typeof messages[key], 'string', `${code} missing ${key}`);
        assert.ok(messages[key].length > 0, `${code} empty ${key}`);
      }
      if (code !== 'en') {
        assert.notEqual(translate(code, 'home.whereTo'), en['home.whereTo']);
      }
    }
  });
});
