export interface Recording {
  id: number;
  patient_id: number;
  user_id: number;
  file_url: string;
  file_path: string;
  file_name: string;
  duration?: number;
  file_size?: number;
  mime_type?: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  error_message?: string;
  metadata?: Record<string, any>;
  created_at: Date;
  updated_at: Date;
}

export interface CreateRecordingRequest {
  patient_id: number;
  file: File;
  metadata?: Record<string, any>;
}

export interface RecordingListResponse {
  recordings: Recording[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
