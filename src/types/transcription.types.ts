export interface Transcription {
  id: number;
  recording_id: number;
  raw_text: string;
  formatted_text?: string;
  confidence_score?: number;
  language: string;
  word_count?: number;
  processing_time?: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error_message?: string;
  whisper_model?: string;
  segments?: TranscriptionSegment[];
  created_at: Date;
  updated_at: Date;
}

export interface TranscriptionSegment {
  id: number;
  seek: number;
  start: number;
  end: number;
  text: string;
  tokens: number[];
  temperature: number;
  avg_logprob: number;
  compression_ratio: number;
  no_speech_prob: number;
}

export interface ProcessTranscriptionRequest {
  recording_id: number;
  language?: string;
}

export interface TranscriptionResponse {
  success: boolean;
  data?: Transcription;
  message?: string;
}
