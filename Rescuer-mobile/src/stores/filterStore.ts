import { create } from 'zustand';
import type { ReportType, Species } from '@rescuer/types';

interface FilterState {
  type: ReportType | null;
  species: Species | null;

  setType: (type: ReportType | null) => void;
  setSpecies: (species: Species | null) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  type: null,
  species: null,

  setType: (type) => set({ type }),
  setSpecies: (species) => set({ species }),
  resetFilters: () => set({ type: null, species: null }),
}));
