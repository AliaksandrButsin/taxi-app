import type { Place } from './types';

export const DEMO_PLACES: Place[] = [
  {
    id: 'old-town',
    name: 'Old Town Market',
    address: 'Rynek Starego Miasta, Warsaw',
    coords: { latitude: 52.2497, longitude: 21.0122 },
    kind: 'poi',
  },
  {
    id: 'palace',
    name: 'Palace of Culture',
    address: 'plac Defilad 1, Warsaw',
    coords: { latitude: 52.2318, longitude: 21.006 },
    kind: 'poi',
  },
  {
    id: 'central',
    name: 'Central Station',
    address: 'Aleje Jerozolimskie 54, Warsaw',
    coords: { latitude: 52.2289, longitude: 21.0032 },
    kind: 'poi',
  },
  {
    id: 'chopin',
    name: 'Chopin Airport',
    address: 'Żwirki i Wigury 1, Warsaw',
    coords: { latitude: 52.1657, longitude: 20.9671 },
    kind: 'poi',
  },
  {
    id: 'lazienki',
    name: 'Łazienki Park',
    address: 'Agrykola 1, Warsaw',
    coords: { latitude: 52.215, longitude: 21.035 },
    kind: 'poi',
  },
  {
    id: 'praga',
    name: 'Praga Koneser',
    address: 'plac Konesera, Warsaw',
    coords: { latitude: 52.255, longitude: 21.044 },
    kind: 'poi',
  },
  {
    id: 'wilanow',
    name: 'Wilanów Palace',
    address: 'Stanisława Kostki Potockiego 10/16, Warsaw',
    coords: { latitude: 52.1652, longitude: 21.0905 },
    kind: 'poi',
  },
  {
    id: 'national',
    name: 'National Stadium',
    address: 'al. Zieleniecka 1, Warsaw',
    coords: { latitude: 52.2394, longitude: 21.0458 },
    kind: 'poi',
  },
  {
    id: 'mokotow',
    name: 'Mokotów Field',
    address: 'Puławska, Warsaw',
    coords: { latitude: 52.193, longitude: 21.023 },
    kind: 'poi',
  },
  {
    id: 'west',
    name: 'Warsaw West',
    address: 'Al. Jerozolimskie 144, Warsaw',
    coords: { latitude: 52.2196, longitude: 20.9656 },
    kind: 'poi',
  },
];

export const DEFAULT_PICKUP: Place = {
  id: 'current',
  name: 'Current location',
  address: 'Śródmieście, Warsaw',
  coords: { latitude: 52.2297, longitude: 21.0122 },
};
