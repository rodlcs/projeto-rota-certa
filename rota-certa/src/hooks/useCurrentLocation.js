import { useCallback, useEffect, useState } from 'react';
import * as Location from 'expo-location';

export function useCurrentLocation(autoLoad = true) {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(autoLoad);
  const [errorMsg, setErrorMsg] = useState('');

  const requestLocation = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('Permissão de localização negada pelo usuário.');
        setLocation(null);
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocation(currentLocation.coords);
    } catch (error) {
      setErrorMsg('Não foi possível obter a localização atual.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoLoad) {
      requestLocation();
    }
  }, [autoLoad, requestLocation]);

  return {
    location,
    loading,
    errorMsg,
    requestLocation,
  };
}
