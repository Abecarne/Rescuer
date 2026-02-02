import { useState, useCallback } from 'react';
import * as Location from 'expo-location';
import type { Coordinates } from '@rescuer/types';

interface LocationState {
  coordinates: Coordinates | null;
  error: string | null;
  loading: boolean;
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    coordinates: null,
    error: null,
    loading: false,
  });

  const getCurrentPosition = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setState({
          coordinates: null,
          error: 'Permission de localisation refusée',
          loading: false,
        });
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setState({
        coordinates: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        error: null,
        loading: false,
      });
    } catch (error) {
      setState({
        coordinates: null,
        error: 'Erreur lors de la récupération de la position',
        loading: false,
      });
    }
  }, []);

  return {
    ...state,
    getCurrentPosition,
  };
}
