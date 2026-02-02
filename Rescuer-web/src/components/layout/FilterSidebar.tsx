'use client';

import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFilterStore } from '@/stores/filterStore';
import type { ReportType, Species } from '@rescuer/types';

const SPECIES_OPTIONS: { value: Species; label: string }[] = [
  { value: 'dog', label: 'Chien' },
  { value: 'cat', label: 'Chat' },
  { value: 'bird', label: 'Oiseau' },
  { value: 'rabbit', label: 'Lapin' },
  { value: 'other', label: 'Autre' },
];

const TYPE_OPTIONS: { value: ReportType; label: string }[] = [
  { value: 'lost', label: 'Perdu' },
  { value: 'found', label: 'Trouvé' },
];

export function FilterSidebar() {
  const { type, species, setType, setSpecies, resetFilters } = useFilterStore();
  const hasFilters = type !== null || species !== null;

  return (
    <aside className="w-64 border-r bg-background p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          <h2 className="font-semibold">Filtres</h2>
        </div>
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            <X className="h-4 w-4 mr-1" />
            Effacer
          </Button>
        )}
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="type-filter">Type</Label>
          <Select
            value={type || 'all'}
            onValueChange={(value) => setType(value === 'all' ? null : (value as ReportType))}
          >
            <SelectTrigger id="type-filter">
              <SelectValue placeholder="Tous les types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              {TYPE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="species-filter">Espece</Label>
          <Select
            value={species || 'all'}
            onValueChange={(value) => setSpecies(value === 'all' ? null : (value as Species))}
          >
            <SelectTrigger id="species-filter">
              <SelectValue placeholder="Toutes les especes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les especes</SelectItem>
              {SPECIES_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t text-xs text-muted-foreground">
        <p>Cliquez sur un marqueur pour voir les details.</p>
      </div>
    </aside>
  );
}
