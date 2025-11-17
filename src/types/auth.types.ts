export interface User {
  id: number;
  email: string;
  name: string;
  role: 'doctor' | 'nurse' | 'admin';
  speciality?: string;
  license_no?: string;
  profile_image?: string;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  role?: 'doctor' | 'nurse' | 'admin';
  speciality?: string;
  license_no?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token?: string;
  };
  message?: string;
}

export interface Session {
  user: User;
  expires: string;
}
