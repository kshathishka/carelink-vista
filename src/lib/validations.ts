import { z } from 'zod';

// Auth validation schemas
export const authSchema = z.object({
  email: z
    .string()
    .trim()
    .email({ message: 'Invalid email address' })
    .max(255, { message: 'Email must be less than 255 characters' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters' })
    .max(128, { message: 'Password must be less than 128 characters' }),
});

// Triage validation schema
export const triageSchema = z.object({
  symptoms: z
    .string()
    .trim()
    .min(10, { message: 'Please provide at least 10 characters describing your symptoms' })
    .max(5000, { message: 'Symptoms description must be less than 5000 characters' }),
});

export type AuthFormData = z.infer<typeof authSchema>;
export type TriageFormData = z.infer<typeof triageSchema>;
