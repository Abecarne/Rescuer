import { z } from 'zod';

export const speciesSchema = z.enum(['dog', 'cat', 'bird', 'rabbit', 'other']);

export const animalSizeSchema = z.enum(['small', 'medium', 'large']);

export const animalGenderSchema = z.enum(['male', 'female', 'unknown']);

export const animalDetailsSchema = z.object({
  species: speciesSchema,
  breed: z.string().optional(),
  name: z.string().optional(),
  color: z.string().min(1, 'La couleur est requise'),
  size: animalSizeSchema,
  gender: animalGenderSchema,
  age: z.string().optional(),
  distinctiveFeatures: z.string().optional(),
  hasCollar: z.boolean(),
  collarDescription: z.string().optional(),
  microchipped: z.boolean().optional(),
});

export type AnimalDetailsSchema = z.infer<typeof animalDetailsSchema>;
