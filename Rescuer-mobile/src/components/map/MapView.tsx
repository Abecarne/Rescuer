import { useCallback, useRef } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import MapViewComponent, { Marker, Callout, PROVIDER_DEFAULT } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { useReports } from '@/hooks/useReports';
import { useMapStore } from '@/stores/mapStore';
import { MapMarker } from './MapMarker';
import { MapCallout } from './MapCallout';
import type { AnimalReport } from '@rescuer/types';

export function MapView() {
  const router = useRouter();
  const mapRef = useRef<MapViewComponent>(null);
  const { center, zoom, setCenter } = useMapStore();
  const { data: reports, isLoading } = useReports();

  const handleMarkerPress = useCallback(
    (report: AnimalReport) => {
      router.push(`/animal/${report.id}`);
    },
    [router]
  );

  const handleRegionChange = useCallback(
    (region: { latitude: number; longitude: number }) => {
      setCenter({
        latitude: region.latitude,
        longitude: region.longitude,
      });
    },
    [setCenter]
  );

  // Convert zoom level to delta (approximate)
  const latitudeDelta = 360 / Math.pow(2, zoom);
  const longitudeDelta = latitudeDelta;

  return (
    <View style={styles.container}>
      <MapViewComponent
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={{
          latitude: center.latitude,
          longitude: center.longitude,
          latitudeDelta,
          longitudeDelta,
        }}
        onRegionChangeComplete={handleRegionChange}
        showsUserLocation
        showsMyLocationButton
        showsCompass
      >
        {reports?.map((report) => (
          <Marker
            key={report.id}
            coordinate={{
              latitude: report.location.coordinates.latitude,
              longitude: report.location.coordinates.longitude,
            }}
            onCalloutPress={() => handleMarkerPress(report)}
          >
            <MapMarker type={report.type} species={report.animal.species} />
            <Callout tooltip>
              <MapCallout report={report} />
            </Callout>
          </Marker>
        ))}
      </MapViewComponent>

      {isLoading && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Chargement...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 16,
    alignSelf: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loadingText: {
    fontSize: 14,
    color: '#666',
  },
});
