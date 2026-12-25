import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createIncomingRequest,
  loadJson,
  saveJson,
  seedDriverHistory,
  StorageKeys,
  type DriverProfile,
  type DriverTripHistory,
  type IncomingRequest,
  type TripStatus,
} from '@cash/shared';

type Docs = {
  license: boolean;
  id: boolean;
  insurance: boolean;
  vehicle: boolean;
};

type Session = {
  signedIn: boolean;
  onboarded: boolean;
  docsDone: boolean;
  profile: DriverProfile;
};

type DriverState = {
  ready: boolean;
  session: Session;
  docs: Docs;
  online: boolean;
  request: IncomingRequest | null;
  tripStatus: TripStatus;
  history: DriverTripHistory[];
  setOnboarded: () => Promise<void>;
  markDoc: (key: keyof Docs) => Promise<void>;
  finishDocs: () => Promise<void>;
  startSignIn: (mode: 'phone' | 'email', value: string) => Promise<void>;
  completeSignIn: () => Promise<void>;
  signOut: () => Promise<void>;
  setProfileName: (name: string) => Promise<void>;
  setVehicle: (vehicle: DriverProfile['vehicle']) => Promise<void>;
  goOnline: () => void;
  goOffline: () => void;
  offerRequest: () => void;
  acceptRequest: () => void;
  declineRequest: () => void;
  setTripStatus: (status: TripStatus) => void;
  completeTrip: (rating?: number) => Promise<void>;
};

const defaultVehicle = {
  make: 'Toyota',
  model: 'Corolla',
  color: 'Silver',
  plate: 'WX 4821C',
  year: '2021',
};

const defaultSession: Session = {
  signedIn: false,
  onboarded: false,
  docsDone: false,
  profile: { name: 'Cash driver', rating: 4.91, vehicle: defaultVehicle },
};

const defaultDocs: Docs = { license: false, id: false, insurance: false, vehicle: false };

const Ctx = createContext<DriverState | null>(null);

export function DriverProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session>(defaultSession);
  const [docs, setDocs] = useState<Docs>(defaultDocs);
  const [online, setOnline] = useState(false);
  const [request, setRequest] = useState<IncomingRequest | null>(null);
  const [tripStatus, setTripStatus] = useState<TripStatus>('idle');
  const [history, setHistory] = useState<DriverTripHistory[]>([]);

  useEffect(() => {
    (async () => {
      setSession(await loadJson(StorageKeys.driverSession, defaultSession));
      setDocs(await loadJson(StorageKeys.driverDocs, defaultDocs));
      const storedHistory = await loadJson<DriverTripHistory[] | null>(StorageKeys.driverHistory, null);
      setHistory(storedHistory ?? seedDriverHistory());
      setReady(true);
    })();
  }, []);

  const persistSession = useCallback(async (next: Session) => {
    setSession(next);
    await saveJson(StorageKeys.driverSession, next);
  }, []);

  const value = useMemo<DriverState>(
    () => ({
      ready,
      session,
      docs,
      online,
      request,
      tripStatus,
      history,
      setOnboarded: async () => persistSession({ ...session, onboarded: true }),
      markDoc: async (key) => {
        const next = { ...docs, [key]: true };
        setDocs(next);
        await saveJson(StorageKeys.driverDocs, next);
      },
      finishDocs: async () => persistSession({ ...session, docsDone: true }),
      startSignIn: async (mode, contact) =>
        persistSession({
          ...session,
          profile: {
            ...session.profile,
            phone: mode === 'phone' ? contact : session.profile.phone,
            email: mode === 'email' ? contact : session.profile.email,
          },
        }),
      completeSignIn: async () => persistSession({ ...session, signedIn: true, onboarded: true }),
      signOut: async () => {
        setOnline(false);
        setRequest(null);
        setTripStatus('idle');
        await persistSession({ ...session, signedIn: false });
      },
      setProfileName: async (name) =>
        persistSession({ ...session, profile: { ...session.profile, name } }),
      setVehicle: async (vehicle) =>
        persistSession({ ...session, profile: { ...session.profile, vehicle } }),
      goOnline: () => setOnline(true),
      goOffline: () => {
        setOnline(false);
        setRequest(null);
      },
      offerRequest: () => {
        if (online && tripStatus === 'idle' && !request) setRequest(createIncomingRequest());
      },
      acceptRequest: () => {
        if (!request) return;
        setTripStatus('assigned');
      },
      declineRequest: () => setRequest(null),
      setTripStatus,
      completeTrip: async (rating) => {
        if (!request) return;
        const item: DriverTripHistory = {
          id: request.id,
          date: new Date().toISOString(),
          pickup: request.pickup.name,
          destination: request.destination.name,
          fareEur: request.fareEur,
          distanceKm: request.distanceKm,
          durationMin: 18,
          passengerName: request.passengerName,
          rating,
        };
        const next = [item, ...history];
        setHistory(next);
        await saveJson(StorageKeys.driverHistory, next);
        setRequest(null);
        setTripStatus('idle');
      },
    }),
    [ready, session, docs, online, request, tripStatus, history, persistSession],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDriver() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('DriverProvider missing');
  return ctx;
}
