import AsyncStorage from '@react-native-async-storage/async-storage';

export async function loadJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function saveJson(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function removeKey(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export const StorageKeys = {
  language: 'cash.language',
  passengerSession: 'cash.passenger.session',
  passengerHistory: 'cash.passenger.history',
  passengerPlaces: 'cash.passenger.places',
  passengerPayment: 'cash.passenger.payment',
  passengerOnboarded: 'cash.passenger.onboarded',
  driverSession: 'cash.driver.session',
  driverHistory: 'cash.driver.history',
  driverOnboarded: 'cash.driver.onboarded',
  driverDocs: 'cash.driver.docs',
  driverVehicle: 'cash.driver.vehicle',
  driverEarnings: 'cash.driver.earnings',
} as const;
