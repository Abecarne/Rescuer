import { z } from 'zod';
import { animalDetailsSchema } from './animal';
import { locationInputSchema } from './location';
import { contactInfoSchema } from './contact';

export const reportTypeSchema = z.enum(['lost', 'found']);

export const reportStatusSchema = z.enum(['active', 'resolved', 'expired']);

export const createReportSchema = z.object({
  type: reportTypeSchema,
  animal: animalDetailsSchema,
  location: locationInputSchema,
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  contactInfo: contactInfoSchema,
  incidentDate: z.string().datetime({ message: 'Date invalide' }),
});

export const reportFiltersSchema = z.object({
  type: reportTypeSchema.optional(),
  species: z.string().optional(),
  status: reportStatusSchema.optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
});

export type CreateReportSchema = z.infer<typeof createReportSchema>;
export type ReportFiltersSchema = z.infer<typeof reportFiltersSchema>;
