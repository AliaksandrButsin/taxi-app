import { estimateFare } from './pricing';
import { DEFAULT_PICKUP, DEMO_PLACES } from './places';
import { uid } from './format';
import type {
  DemoDriver,
  DriverTripHistory,
  HistoryItem,
  IncomingRequest,
  PaymentMethod,
  Place,
  RideClassId,
  Trip,
} from './types';

export const DEMO_SMS_CODE = '123456';

export const DEFAULT_PAYMENTS: PaymentMethod[] = [
  { id: 'cash', kind: 'cash', label: 'Cash', stub: true },
  { id: 'card-stub', kind: 'card', label: 'Card · stub', last4: '4242', stub: true },
];

export const DEMO_DRIVERS: DemoDriver[] = [
  {
    id: 'drv-mira',
    name: 'Mira K.',
    rating: 4.92,
    trips: 1840,
    plate: 'WX 4821C',
    vehicle: 'Toyota Corolla · silver',
    coords: { latitude: 52.232, longitude: 21.01 },
  },
  {
    id: 'drv-jonas',
    name: 'Jonas P.',
    rating: 4.88,
    trips: 960,
    plate: 'WX 1190A',
    vehicle: 'Škoda Octavia · navy',
    coords: { latitude: 52.226, longitude: 21.018 },
  },
];

export function createPassengerTrip(input: {
  pickup: Place;
  destination: Place;
  rideClass: RideClassId;
  paymentMethodId: string;
}): Trip {
  return {
    id: uid('trip'),
    status: 'matching',
    pickup: input.pickup,
    destination: input.destination,
    rideClass: input.rideClass,
    estimate: estimateFare(input.pickup.coords, input.destination.coords, input.rideClass),
    paymentMethodId: input.paymentMethodId,
  };
}

export function assignDemoDriver(trip: Trip): Trip {
  const driver = DEMO_DRIVERS[Math.floor(Math.random() * DEMO_DRIVERS.length)];
  return { ...trip, status: 'assigned', driver };
}

export function tripToHistory(trip: Trip, paymentLabel: string): HistoryItem {
  return {
    id: trip.id,
    date: new Date(trip.completedAt ?? Date.now()).toISOString(),
    pickup: trip.pickup.name,
    destination: trip.destination.name,
    priceEur: trip.estimate.priceEur,
    distanceKm: trip.estimate.distanceKm,
    durationMin: trip.estimate.durationMin,
    rideClass: trip.rideClass,
    paymentLabel,
    rating: trip.rating,
    driverName: trip.driver?.name ?? 'Cash driver',
  };
}

export function seedPassengerHistory(): HistoryItem[] {
  const pickup = DEMO_PLACES[2];
  const destination = DEMO_PLACES[0];
  const estimate = estimateFare(pickup.coords, destination.coords, 'street');
  return [
    {
      id: 'hist-seed-1',
      date: new Date(Date.now() - 86400000 * 2).toISOString(),
      pickup: pickup.name,
      destination: destination.name,
      priceEur: estimate.priceEur,
      distanceKm: estimate.distanceKm,
      durationMin: estimate.durationMin,
      rideClass: 'street',
      paymentLabel: 'Cash',
      rating: 5,
      driverName: 'Mira K.',
    },
  ];
}

export function createIncomingRequest(): IncomingRequest {
  const pickup = DEMO_PLACES[1];
  const destination = DEMO_PLACES[4];
  const estimate = estimateFare(pickup.coords, destination.coords, 'comfort');
  return {
    id: uid('req'),
    passengerName: 'Alex R.',
    passengerRating: 4.86,
    pickup,
    destination,
    fareEur: estimate.priceEur,
    distanceKm: estimate.distanceKm,
    etaMin: 4,
  };
}

export function seedDriverHistory(): DriverTripHistory[] {
  const pickup = DEMO_PLACES[2];
  const destination = DEMO_PLACES[3];
  const estimate = estimateFare(pickup.coords, destination.coords, 'street');
  return [
    {
      id: 'drv-hist-1',
      date: new Date(Date.now() - 3600000 * 5).toISOString(),
      pickup: pickup.name,
      destination: destination.name,
      fareEur: estimate.priceEur,
      distanceKm: estimate.distanceKm,
      durationMin: estimate.durationMin,
      passengerName: 'Alex R.',
      rating: 5,
    },
    {
      id: 'drv-hist-2',
      date: new Date(Date.now() - 86400000).toISOString(),
      pickup: DEMO_PLACES[0].name,
      destination: DEMO_PLACES[6].name,
      fareEur: 18.4,
      distanceKm: 11.2,
      durationMin: 28,
      passengerName: 'Noah B.',
      rating: 4,
    },
  ];
}

export function defaultSavedPlaces(): Place[] {
  return [
    { ...DEMO_PLACES[0], id: 'saved-home', name: 'Home', kind: 'home' },
    { ...DEMO_PLACES[2], id: 'saved-work', name: 'Work', kind: 'work' },
  ];
}

export { DEFAULT_PICKUP, DEMO_PLACES };
