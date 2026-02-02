import type { Species, AnimalSize, AnimalGender, ReportType } from '@rescuer/types';

const SPECIES_LABELS: Record<Species, { fr: string; en: string }> = {
  dog: { fr: 'Chien', en: 'Dog' },
  cat: { fr: 'Chat', en: 'Cat' },
  bird: { fr: 'Oiseau', en: 'Bird' },
  rabbit: { fr: 'Lapin', en: 'Rabbit' },
  other: { fr: 'Autre', en: 'Other' },
};

const SIZE_LABELS: Record<AnimalSize, { fr: string; en: string }> = {
  small: { fr: 'Petit', en: 'Small' },
  medium: { fr: 'Moyen', en: 'Medium' },
  large: { fr: 'Grand', en: 'Large' },
};

const GENDER_LABELS: Record<AnimalGender, { fr: string; en: string }> = {
  male: { fr: 'Mâle', en: 'Male' },
  female: { fr: 'Femelle', en: 'Female' },
  unknown: { fr: 'Inconnu', en: 'Unknown' },
};

const REPORT_TYPE_LABELS: Record<ReportType, { fr: string; en: string }> = {
  lost: { fr: 'Perdu', en: 'Lost' },
  found: { fr: 'Trouvé', en: 'Found' },
};

export function formatSpecies(species: Species, locale: 'fr' | 'en' = 'fr'): string {
  return SPECIES_LABELS[species][locale];
}

export function formatSize(size: AnimalSize, locale: 'fr' | 'en' = 'fr'): string {
  return SIZE_LABELS[size][locale];
}

export function formatGender(gender: AnimalGender, locale: 'fr' | 'en' = 'fr'): string {
  return GENDER_LABELS[gender][locale];
}

export function formatReportType(type: ReportType, locale: 'fr' | 'en' = 'fr'): string {
  return REPORT_TYPE_LABELS[type][locale];
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}
