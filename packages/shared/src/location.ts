import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { WARSAW } from './geo';
import type { LatLng } from './types';

export function useDeviceLocation() {
  const [coords, setCoords] = useState<LatLng>(WARSAW);
  const [fromDevice, setFromDevice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          if (active) setError('denied');
          return;
        }
        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        if (active) {
          setCoords({
            latitude: current.coords.latitude,
            longitude: current.coords.longitude,
          });
          setFromDevice(true);
        }
      } catch {
        if (active) setError('unavailable');
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return { coords, fromDevice, error };
}
