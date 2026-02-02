export type Species = 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';

export type AnimalSize = 'small' | 'medium' | 'large';

export type AnimalGender = 'male' | 'female' | 'unknown';

export interface AnimalDetails {
  species: Species;
  breed?: string;
  name?: string;
  color: string;
  size: AnimalSize;
  gender: AnimalGender;
  age?: string;
  distinctiveFeatures?: string;
  hasCollar: boolean;
  collarDescription?: string;
  microchipped?: boolean;
}
