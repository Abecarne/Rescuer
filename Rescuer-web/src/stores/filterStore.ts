import { create } from 'zustand';
import type { ReportType, Species } from '@rescuer/types';

interface FilterState {
  type: ReportType | null;
  species: Species | null;
  dateRange: { from: string | null; to: string | null };

  setType: (type: ReportType | null) => void;
  setSpecies: (species: Species | null) => void;
  setDateRange: (from: string | null, to: string | null) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  type: null,
  species: null,
  dateRange: { from: null, to: null },

  setType: (type) => set({ type }),
  setSpecies: (species) => set({ species }),
  setDateRange: (from, to) => set({ dateRange: { from, to } }),
  resetFilters: () =>
    set({
      type: null,
      species: null,
      dateRange: { from: null, to: null },
    }),
}));
