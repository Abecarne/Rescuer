import { z } from 'zod';

export const contactPreferenceSchema = z.enum(['phone', 'email', 'both']);

export const contactInfoSchema = z
  .object({
    name: z.string().min(1, 'Le nom est requis'),
    phone: z.string().optional(),
    email: z.string().email('Email invalide').optional(),
    preferredContact: contactPreferenceSchema,
  })
  .refine((data) => data.phone || data.email, {
    message: 'Au moins un moyen de contact est requis (téléphone ou email)',
  });

export type ContactInfoSchema = z.infer<typeof contactInfoSchema>;
