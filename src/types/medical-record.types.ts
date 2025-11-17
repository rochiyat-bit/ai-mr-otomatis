export interface MedicalRecord {
  id: number;
  patient_id: number;
  user_id: number;
  transcription_id?: number;
  visit_date: Date;
  visit_type?: string;
  chief_complaint?: string;
  present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  differential_diagnosis?: string;
  treatment_plan?: string;
  medications?: Medication[];
  lab_results?: Record<string, any>;
  vital_signs?: VitalSigns;
  notes?: string;
  follow_up_date?: Date;
  status: 'draft' | 'finalized' | 'archived';
  is_edited: boolean;
  version: number;
  created_at: Date;
  updated_at: Date;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
}

export interface VitalSigns {
  blood_pressure?: string;
  temperature?: string;
  heart_rate?: string;
  respiratory_rate?: string;
  oxygen_saturation?: string;
  weight?: string;
  height?: string;
}

export interface CreateMedicalRecordRequest {
  patient_id: number;
  transcription_id?: number;
  visit_date: string;
  visit_type?: string;
  chief_complaint?: string;
  present_illness?: string;
  physical_examination?: string;
  diagnosis?: string;
  differential_diagnosis?: string;
  treatment_plan?: string;
  medications?: Medication[];
  lab_results?: Record<string, any>;
  vital_signs?: VitalSigns;
  notes?: string;
  follow_up_date?: string;
}

export interface UpdateMedicalRecordRequest extends Partial<CreateMedicalRecordRequest> {
  status?: 'draft' | 'finalized' | 'archived';
}

export interface MedicalRecordListResponse {
  records: MedicalRecord[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
