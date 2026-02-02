'use client';

import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Coordinates } from '@rescuer/types';

// Custom pin icon
const pinIcon = L.divIcon({
  className: 'custom-pin',
  html: `
    <div style="
      width: 32px;
      height: 32px;
      background-color: #3B82F6;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid white;
      box-shadow: 0 3px 10px rgba(0,0,0,0.3);
    ">
      <div style="
        width: 10px;
        height: 10px;
        background: white;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
      "></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

interface LocationPickerMapProps {
  coordinates?: Coordinates;
  onChange: (coordinates: Coordinates) => void;
}

export default function LocationPickerMap({ coordinates, onChange }: LocationPickerMapProps) {
  const mapIdRef = useRef(`leaflet-picker-${Math.random().toString(36).slice(2)}`);
  const mapId = mapIdRef.current;

  useEffect(() => {
    return () => {
      const container = L.DomUtil.get(mapId) as (HTMLElement & { _leaflet_id?: number }) | null;
      if (container?._leaflet_id != null) {
        // Ensure the container can be re-initialized after strict-mode remounts / fast refresh.
        delete container._leaflet_id;
      }
    };
  }, [mapId]);

  const initialCenter = useMemo<[number, number]>(
    () => [coordinates?.latitude || 46.603354, coordinates?.longitude || 1.888334],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const initialZoom = useMemo(
    () => (coordinates ? 14 : 5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <MapContainer
      id={mapId}
      center={initialCenter}
      zoom={initialZoom}
      className="w-full h-full"
      dragging={true}
      scrollWheelZoom={true}
      placeholder={
        <div className="w-full h-full flex items-center justify-center bg-gray-100">
          <p className="text-gray-500 text-sm">Chargement de la carte...</p>
        </div>
      }
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapClickHandler onChange={onChange} />
      <MapCenterHandler coordinates={coordinates} />

      {coordinates && (
        <Marker
          position={[coordinates.latitude, coordinates.longitude]}
          icon={pinIcon}
        />
      )}
    </MapContainer>
  );
}

function MapClickHandler({ onChange }: { onChange: (coords: Coordinates) => void }) {
  useMapEvents({
    click: (e) => {
      onChange({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
      });
    },
  });
  return null;
}

function MapCenterHandler({ coordinates }: { coordinates?: Coordinates }) {
  const map = useMap();

  useEffect(() => {
    if (coordinates) {
      map.flyTo([coordinates.latitude, coordinates.longitude], 14);
    }
  }, [map, coordinates?.latitude, coordinates?.longitude]);

  return null;
}
