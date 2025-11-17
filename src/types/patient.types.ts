export interface Patient {
  id: number;
  user_id: number;
  medical_id: string;
  name: string;
  date_of_birth: Date;
  gender: 'Male' | 'Female' | 'Other';
  phone?: string;
  email?: string;
  address?: string;
  blood_type?: string;
  allergies?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  insurance_info?: Record<string, any>;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CreatePatientRequest {
  medical_id: string;
  name: string;
  date_of_birth: string;
  gender: 'Male' | 'Female' | 'Other';
  phone?: string;
  email?: string;
  address?: string;
  blood_type?: string;
  allergies?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  insurance_info?: Record<string, any>;
}

export interface UpdatePatientRequest extends Partial<CreatePatientRequest> {}

export interface PatientListResponse {
  patients: Patient[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
