import { estimateDurationMin, haversineKm } from './geo';
import type { FareEstimate, LatLng, RideClass, RideClassId } from './types';

export const RIDE_CLASSES: RideClass[] = [
  { id: 'street', seats: 4, etaMin: 3, multiplier: 1 },
  { id: 'comfort', seats: 4, etaMin: 5, multiplier: 1.35 },
  { id: 'van', seats: 6, etaMin: 7, multiplier: 1.7 },
  { id: 'quiet', seats: 4, etaMin: 6, multiplier: 1.2 },
];

const BASE_EUR = 2.4;
const PER_KM_EUR = 0.95;
const PER_MIN_EUR = 0.18;
const MIN_FARE_EUR = 5.5;

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function estimateFare(
  pickup: LatLng,
  destination: LatLng,
  classId: RideClassId,
): FareEstimate {
  const rideClass = RIDE_CLASSES.find((c) => c.id === classId) ?? RIDE_CLASSES[0];
  const distanceKm = Math.max(0.4, haversineKm(pickup, destination) * 1.28);
  const durationMin = estimateDurationMin(distanceKm);
  const raw =
    (BASE_EUR + distanceKm * PER_KM_EUR + durationMin * PER_MIN_EUR) *
    rideClass.multiplier;
  return {
    classId: rideClass.id,
    distanceKm: Math.round(distanceKm * 10) / 10,
    durationMin,
    priceEur: roundMoney(Math.max(MIN_FARE_EUR * rideClass.multiplier, raw)),
    etaMin: rideClass.etaMin,
  };
}

export function estimatesForRoute(pickup: LatLng, destination: LatLng): FareEstimate[] {
  return RIDE_CLASSES.map((c) => estimateFare(pickup, destination, c.id));
}
