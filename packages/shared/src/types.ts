export type LatLng = { latitude: number; longitude: number };

export type Place = {
  id: string;
  name: string;
  address: string;
  coords: LatLng;
  kind?: 'home' | 'work' | 'saved' | 'poi';
};

export type RideClassId = 'street' | 'comfort' | 'van' | 'quiet';

export type RideClass = {
  id: RideClassId;
  seats: number;
  etaMin: number;
  multiplier: number;
};

export type FareEstimate = {
  classId: RideClassId;
  distanceKm: number;
  durationMin: number;
  priceEur: number;
  etaMin: number;
};

export type PaymentMethod = {
  id: string;
  kind: 'cash' | 'card';
  label: string;
  last4?: string;
  stub: true;
};

export type PassengerProfile = {
  name: string;
  phone?: string;
  email?: string;
};

export type DriverProfile = {
  name: string;
  phone?: string;
  email?: string;
  rating: number;
  vehicle: {
    make: string;
    model: string;
    color: string;
    plate: string;
    year: string;
  };
};

export type TripStatus =
  | 'idle'
  | 'matching'
  | 'assigned'
  | 'arriving'
  | 'arrived'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type DemoDriver = {
  id: string;
  name: string;
  rating: number;
  trips: number;
  plate: string;
  vehicle: string;
  coords: LatLng;
};

export type Trip = {
  id: string;
  status: TripStatus;
  pickup: Place;
  destination: Place;
  rideClass: RideClassId;
  estimate: FareEstimate;
  driver?: DemoDriver;
  startedAt?: number;
  completedAt?: number;
  rating?: number;
  comment?: string;
  paymentMethodId: string;
};

export type HistoryItem = {
  id: string;
  date: string;
  pickup: string;
  destination: string;
  priceEur: number;
  distanceKm: number;
  durationMin: number;
  rideClass: RideClassId;
  paymentLabel: string;
  rating?: number;
  driverName: string;
};

export type DriverTripHistory = {
  id: string;
  date: string;
  pickup: string;
  destination: string;
  fareEur: number;
  distanceKm: number;
  durationMin: number;
  passengerName: string;
  rating?: number;
};

export type IncomingRequest = {
  id: string;
  passengerName: string;
  passengerRating: number;
  pickup: Place;
  destination: Place;
  fareEur: number;
  distanceKm: number;
  etaMin: number;
};

export type SupportTicket = {
  id: string;
  topic: string;
  message: string;
  createdAt: string;
};
