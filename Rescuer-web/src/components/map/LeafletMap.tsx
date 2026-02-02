'use client';

import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useMapStore } from '@/stores/mapStore';
import { MapPopup } from './MapPopup';
import type { AnimalReport } from '@rescuer/types';

// Fix for default marker icons in Next.js
const createCustomIcon = (type: 'lost' | 'found', species: string) => {
  const color = type === 'lost' ? '#EF4444' : '#22C55E';
  const emoji = species === 'dog' ? '🐕' : species === 'cat' ? '🐈' : species === 'bird' ? '🐦' : species === 'rabbit' ? '🐰' : '🐾';

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background-color: ${color};
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        border: 3px solid white;
        cursor: pointer;
      ">
        <span style="font-size: 16px;">${emoji}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

interface LeafletMapProps {
  reports: AnimalReport[];
}

export default function LeafletMap({ reports }: LeafletMapProps) {
  const { center, zoom } = useMapStore();
  const mapIdRef = useRef(`leaflet-map-${Math.random().toString(36).slice(2)}`);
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
    () => [center.latitude, center.longitude],
    // Only use initial values, don't re-create on every center change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <MapContainer
      id={mapId}
      center={initialCenter}
      zoom={zoom}
      className="w-full h-full"
      dragging={true}
      scrollWheelZoom={true}
      placeholder={
        <div className="w-full h-full flex items-center justify-center bg-gray-100">
          <p className="text-gray-500">Chargement de la carte...</p>
        </div>
      }
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapEventHandler />

      {reports.map((report) => (
        <Marker
          key={report.id}
          position={[
            report.location.coordinates.latitude,
            report.location.coordinates.longitude,
          ]}
          icon={createCustomIcon(report.type, report.animal.species)}
        >
          <Popup>
            <MapPopup report={report} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

function MapEventHandler() {
  const { setCenter, setZoom } = useMapStore();

  useMapEvents({
    moveend: (e) => {
      const map = e.target;
      const newCenter = map.getCenter();
      setCenter({
        latitude: newCenter.lat,
        longitude: newCenter.lng,
      });
    },
    zoomend: (e) => {
      const map = e.target;
      setZoom(map.getZoom());
    },
  });

  return null;
}
