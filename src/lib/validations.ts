import { z } from 'zod';

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  phone: z.string().optional().nullable(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const profileSchema = z.object({
  full_name: z.string().min(1, 'Name is required').optional().nullable(),
  age: z.number().min(1).max(120).optional().nullable(),
  gender: z.enum(['male', 'female', 'other']).optional().nullable(),
  weight_kg: z.number().positive().optional().nullable(),
  height_cm: z.number().positive().optional().nullable(),
  diabetes_type: z.string().optional().nullable(),
  diagnosis_years: z.number().min(0).max(100).optional().nullable(),
});

export const glucoseLogSchema = z.object({
  value_mg_dl: z.number().min(20, 'Glucose value seems too low').max(600, 'Glucose value seems too high'),
  reading_type: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const mealLogSchema = z.object({
  meal_type: z.string(),
  description: z.string().optional().nullable(),
  estimated_carbs_g: z.number().positive().optional().nullable(),
  foods: z.array(z.string()).optional().nullable(),
});

export const medicationSchema = z.object({
  name: z.string().min(1, 'Medication name is required'),
  dosage: z.string().optional().nullable(),
  frequency: z.string().optional().nullable(),
  times: z.array(z.string()).optional().nullable(),
  notes: z.string().optional().nullable(),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type GlucoseLogInput = z.infer<typeof glucoseLogSchema>;
export type MealLogInput = z.infer<typeof mealLogSchema>;
export type MedicationInput = z.infer<typeof medicationSchema>;
