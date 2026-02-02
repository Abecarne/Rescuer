import { useCallback, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT, MapPressEvent } from 'react-native-maps';
import { Locate } from 'lucide-react-native';
import type { Coordinates } from '@rescuer/types';
import { useLocation } from '@/hooks/useLocation';

interface LocationPickerProps {
  coordinates?: Coordinates;
  onChange: (coordinates: Coordinates) => void;
}

export function LocationPicker({ coordinates, onChange }: LocationPickerProps) {
  const mapRef = useRef<MapView>(null);
  const { getCurrentPosition, coordinates: geoCoords, loading } = useLocation();

  const handleUseCurrentLocation = useCallback(async () => {
    await getCurrentPosition();
  }, [getCurrentPosition]);

  // Update when geolocation changes
  useEffect(() => {
    if (geoCoords && (!coordinates || coordinates.latitude !== geoCoords.latitude)) {
      onChange(geoCoords);
      mapRef.current?.animateToRegion({
        latitude: geoCoords.latitude,
        longitude: geoCoords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  }, [geoCoords, coordinates, onChange]);

  const handleMapPress = useCallback(
    (event: MapPressEvent) => {
      const { coordinate } = event.nativeEvent;
      onChange({
        latitude: coordinate.latitude,
        longitude: coordinate.longitude,
      });
    },
    [onChange]
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.locationButton}
        onPress={handleUseCurrentLocation}
        disabled={loading}
      >
        <Locate size={20} color="#3B82F6" />
        <Text style={styles.locationButtonText}>
          {loading ? 'Localisation...' : 'Utiliser ma position'}
        </Text>
      </TouchableOpacity>

      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          initialRegion={{
            latitude: coordinates?.latitude || 46.603354,
            longitude: coordinates?.longitude || 1.888334,
            latitudeDelta: coordinates ? 0.01 : 10,
            longitudeDelta: coordinates ? 0.01 : 10,
          }}
          onPress={handleMapPress}
          showsUserLocation
        >
          {coordinates && (
            <Marker
              coordinate={{
                latitude: coordinates.latitude,
                longitude: coordinates.longitude,
              }}
              pinColor="#3B82F6"
            />
          )}
        </MapView>
      </View>

      {coordinates && (
        <Text style={styles.coordinatesText}>
          Position: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
        </Text>
      )}

      <Text style={styles.hint}>Touchez la carte pour selectionner une position</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#3B82F6',
    borderRadius: 8,
  },
  locationButtonText: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  mapContainer: {
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  map: {
    flex: 1,
  },
  coordinatesText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
