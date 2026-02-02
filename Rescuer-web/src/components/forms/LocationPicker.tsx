'use client';

import { useCallback, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Locate } from 'lucide-react';
import type { Coordinates } from '@rescuer/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGeolocation } from '@/hooks/useGeolocation';

// Dynamic import to avoid SSR issues
const LocationPickerMap = dynamic(() => import('./LocationPickerMap'), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-muted rounded-md flex items-center justify-center">
      <p className="text-muted-foreground text-sm">Chargement de la carte...</p>
    </div>
  ),
});

interface LocationPickerProps {
  coordinates?: Coordinates;
  onChange: (coordinates: Coordinates) => void;
  onAddressChange?: (address: string) => void;
}

export function LocationPicker({ coordinates, onChange, onAddressChange }: LocationPickerProps) {
  const [address, setAddress] = useState('');
  const { getCurrentPosition, coordinates: geoCoordinates, loading: geoLoading } = useGeolocation();

  const handleUseCurrentLocation = useCallback(() => {
    getCurrentPosition();
  }, [getCurrentPosition]);

  // Effect to update coordinates when geolocation succeeds
  useEffect(() => {
    if (geoCoordinates && (!coordinates || coordinates.latitude !== geoCoordinates.latitude)) {
      onChange(geoCoordinates);
    }
  }, [geoCoordinates, coordinates, onChange]);

  const handleAddressChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setAddress(e.target.value);
      onAddressChange?.(e.target.value);
    },
    [onAddressChange]
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={handleUseCurrentLocation}
          disabled={geoLoading}
        >
          <Locate className="mr-2 h-4 w-4" />
          {geoLoading ? 'Localisation...' : 'Utiliser ma position'}
        </Button>
      </div>

      <div className="h-64 rounded-md overflow-hidden border">
        <LocationPickerMap coordinates={coordinates} onChange={onChange} />
      </div>

      {coordinates && (
        <p className="text-sm text-muted-foreground">
          Position selectionnee: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="address">Adresse (optionnel)</Label>
        <Input
          id="address"
          value={address}
          onChange={handleAddressChange}
          placeholder="Ex: 123 Rue de Paris, 75001 Paris"
        />
      </div>
    </div>
  );
}
