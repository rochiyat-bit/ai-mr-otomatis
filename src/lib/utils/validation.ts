import { z } from 'zod';

// Auth schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  name: z.string().min(1, 'Name is required'),
  role: z.enum(['doctor', 'nurse', 'admin']).optional(),
  speciality: z.string().optional(),
  license_no: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Patient schemas
export const createPatientSchema = z.object({
  medical_id: z.string().min(1, 'Medical ID is required'),
  name: z.string().min(1, 'Name is required'),
  date_of_birth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
  gender: z.enum(['Male', 'Female', 'Other']),
  phone: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  address: z.string().optional(),
  blood_type: z.string().optional(),
  allergies: z.string().optional(),
  emergency_contact: z.string().optional(),
  emergency_phone: z.string().optional(),
  insurance_info: z.record(z.any()).optional(),
});

export const updatePatientSchema = createPatientSchema.partial();

// Recording schemas
export const createRecordingSchema = z.object({
  patient_id: z.number().int().positive('Patient ID must be a positive integer'),
  metadata: z.record(z.any()).optional(),
});

// Transcription schemas
export const processTranscriptionSchema = z.object({
  recording_id: z.number().int().positive('Recording ID must be a positive integer'),
  language: z.string().length(2, 'Language code must be 2 characters').optional(),
});

// Medical Record schemas
export const medicationSchema = z.object({
  name: z.string().min(1, 'Medication name is required'),
  dosage: z.string().min(1, 'Dosage is required'),
  frequency: z.string().min(1, 'Frequency is required'),
  duration: z.string().min(1, 'Duration is required'),
  notes: z.string().optional(),
});

export const vitalSignsSchema = z.object({
  blood_pressure: z.string().optional(),
  temperature: z.string().optional(),
  heart_rate: z.string().optional(),
  respiratory_rate: z.string().optional(),
  oxygen_saturation: z.string().optional(),
  weight: z.string().optional(),
  height: z.string().optional(),
});

export const createMedicalRecordSchema = z.object({
  patient_id: z.number().int().positive('Patient ID must be a positive integer'),
  transcription_id: z.number().int().positive().optional(),
  visit_date: z.string().datetime('Invalid datetime format'),
  visit_type: z.string().optional(),
  chief_complaint: z.string().optional(),
  present_illness: z.string().optional(),
  physical_examination: z.string().optional(),
  diagnosis: z.string().optional(),
  differential_diagnosis: z.string().optional(),
  treatment_plan: z.string().optional(),
  medications: z.array(medicationSchema).optional(),
  lab_results: z.record(z.any()).optional(),
  vital_signs: vitalSignsSchema.optional(),
  notes: z.string().optional(),
  follow_up_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)').optional(),
});

export const updateMedicalRecordSchema = createMedicalRecordSchema
  .partial()
  .extend({
    status: z.enum(['draft', 'finalized', 'archived']).optional(),
  });

// Query parameter schemas
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(10),
  search: z.string().optional(),
  sort_by: z.string().optional(),
  sort_order: z.enum(['asc', 'desc']).optional().default('desc'),
});
