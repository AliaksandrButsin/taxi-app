import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_PAYMENTS,
  DEFAULT_PICKUP,
  assignDemoDriver,
  createPassengerTrip,
  defaultSavedPlaces,
  loadJson,
  saveJson,
  seedPassengerHistory,
  StorageKeys,
  tripToHistory,
  type HistoryItem,
  type PassengerProfile,
  type PaymentMethod,
  type Place,
  type RideClassId,
  type Trip,
} from '@cash/shared';

type Session = {
  signedIn: boolean;
  onboarded: boolean;
  profile: PassengerProfile;
  contactMode?: 'phone' | 'email';
};

type PassengerState = {
  ready: boolean;
  session: Session;
  pickup: Place;
  destination: Place | null;
  rideClass: RideClassId;
  trip: Trip | null;
  history: HistoryItem[];
  places: Place[];
  payments: PaymentMethod[];
  paymentId: string;
  setOnboarded: () => Promise<void>;
  startSignIn: (mode: 'phone' | 'email', value: string) => Promise<void>;
  completeSignIn: () => Promise<void>;
  signOut: () => Promise<void>;
  setProfileName: (name: string) => Promise<void>;
  setPickup: (place: Place) => void;
  setDestination: (place: Place | null) => void;
  setRideClass: (id: RideClassId) => void;
  setPaymentId: (id: string) => Promise<void>;
  addSavedPlace: (place: Place) => Promise<void>;
  requestRide: () => void;
  advanceTrip: (next: Trip) => void;
  cancelTrip: () => void;
  completeTrip: (rating?: number, comment?: string) => Promise<HistoryItem | null>;
};

const Ctx = createContext<PassengerState | null>(null);

const defaultSession: Session = {
  signedIn: false,
  onboarded: false,
  profile: { name: 'Cash rider' },
};

export function PassengerProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session>(defaultSession);
  const [pickup, setPickup] = useState<Place>(DEFAULT_PICKUP);
  const [destination, setDestination] = useState<Place | null>(null);
  const [rideClass, setRideClass] = useState<RideClassId>('street');
  const [trip, setTrip] = useState<Trip | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [places, setPlaces] = useState<Place[]>(defaultSavedPlaces());
  const [payments] = useState<PaymentMethod[]>(DEFAULT_PAYMENTS);
  const [paymentId, setPaymentIdState] = useState('cash');

  useEffect(() => {
    (async () => {
      const storedSession = await loadJson<Session>(StorageKeys.passengerSession, defaultSession);
      const storedHistory = await loadJson<HistoryItem[] | null>(StorageKeys.passengerHistory, null);
      const storedPlaces = await loadJson<Place[] | null>(StorageKeys.passengerPlaces, null);
      const storedPay = await loadJson<string>(StorageKeys.passengerPayment, 'cash');
      setSession(storedSession);
      setHistory(storedHistory ?? seedPassengerHistory());
      setPlaces(storedPlaces ?? defaultSavedPlaces());
      setPaymentIdState(storedPay);
      setReady(true);
    })();
  }, []);

  const persistSession = useCallback(async (next: Session) => {
    setSession(next);
    await saveJson(StorageKeys.passengerSession, next);
  }, []);

  const value = useMemo<PassengerState>(
    () => ({
      ready,
      session,
      pickup,
      destination,
      rideClass,
      trip,
      history,
      places,
      payments,
      paymentId,
      setOnboarded: async () => persistSession({ ...session, onboarded: true }),
      startSignIn: async (mode, contact) =>
        persistSession({
          ...session,
          contactMode: mode,
          profile: {
            ...session.profile,
            phone: mode === 'phone' ? contact : session.profile.phone,
            email: mode === 'email' ? contact : session.profile.email,
          },
        }),
      completeSignIn: async () => persistSession({ ...session, signedIn: true, onboarded: true }),
      signOut: async () => persistSession({ ...session, signedIn: false }),
      setProfileName: async (name) =>
        persistSession({ ...session, profile: { ...session.profile, name } }),
      setPickup,
      setDestination,
      setRideClass,
      setPaymentId: async (id) => {
        setPaymentIdState(id);
        await saveJson(StorageKeys.passengerPayment, id);
      },
      addSavedPlace: async (place) => {
        const next = [...places, place];
        setPlaces(next);
        await saveJson(StorageKeys.passengerPlaces, next);
      },
      requestRide: () => {
        if (!destination) return;
        setTrip(
          createPassengerTrip({
            pickup,
            destination,
            rideClass,
            paymentMethodId: paymentId,
          }),
        );
      },
      advanceTrip: (next) => setTrip(next),
      cancelTrip: () => setTrip(null),
      completeTrip: async (rating, comment) => {
        if (!trip) return null;
        const finished: Trip = {
          ...trip,
          status: 'completed',
          completedAt: Date.now(),
          rating,
          comment,
        };
        const payment = payments.find((p) => p.id === finished.paymentMethodId);
        const item = tripToHistory(finished, payment?.label ?? 'Cash');
        const nextHistory = [item, ...history];
        setHistory(nextHistory);
        await saveJson(StorageKeys.passengerHistory, nextHistory);
        setTrip(null);
        setDestination(null);
        return item;
      },
    }),
    [
      ready,
      session,
      pickup,
      destination,
      rideClass,
      trip,
      history,
      places,
      payments,
      paymentId,
      persistSession,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePassenger() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('PassengerProvider missing');
  return ctx;
}

export function assignIfMatching(trip: Trip): Trip {
  return trip.status === 'matching' ? assignDemoDriver(trip) : trip;
}
