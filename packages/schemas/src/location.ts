import { z } from 'zod';

export const coordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export const locationInputSchema = z.object({
  coordinates: coordinatesSchema,
  address: z.string().optional(),
});

export const boundingBoxSchema = z.object({
  northEast: coordinatesSchema,
  southWest: coordinatesSchema,
});

export type CoordinatesSchema = z.infer<typeof coordinatesSchema>;
export type LocationInputSchema = z.infer<typeof locationInputSchema>;
export type BoundingBoxSchema = z.infer<typeof boundingBoxSchema>;
