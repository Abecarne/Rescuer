'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { useReports } from '@/hooks/useReports';

// Dynamic import to avoid SSR issues with Leaflet
const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-muted">
      <p className="text-muted-foreground">Chargement de la carte...</p>
    </div>
  ),
});

export function MapView() {
  const { data: reports, isLoading } = useReports();

  // Memoize reports array to prevent unnecessary re-renders
  const stableReports = useMemo(() => reports || [], [reports]);

  return (
    <div className="w-full h-full relative">
      <LeafletMap reports={stableReports} />

      {isLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-background px-4 py-2 rounded-md shadow-md z-[1000]">
          Chargement des signalements...
        </div>
      )}
    </div>
  );
}
