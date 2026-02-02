import { create } from 'zustand';
import type { Coordinates, BoundingBox } from '@rescuer/types';

interface MapState {
  center: Coordinates;
  zoom: number;
  bounds: BoundingBox | null;
  selectedReportId: string | null;

  setCenter: (center: Coordinates) => void;
  setZoom: (zoom: number) => void;
  setBounds: (bounds: BoundingBox) => void;
  selectReport: (id: string | null) => void;
  flyTo: (coordinates: Coordinates, zoom?: number) => void;
}

export const useMapStore = create<MapState>((set) => ({
  center: { latitude: 46.603354, longitude: 1.888334 }, // France center
  zoom: 5,
  bounds: null,
  selectedReportId: null,

  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  setBounds: (bounds) => set({ bounds }),
  selectReport: (id) => set({ selectedReportId: id }),
  flyTo: (coordinates, zoom) =>
    set({
      center: coordinates,
      zoom: zoom ?? 14,
    }),
}));
