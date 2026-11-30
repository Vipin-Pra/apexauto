import { UserRole } from '@/features/authentication/types/auth';

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  phone?: string | null;
  role: UserRole;
}

export interface UpdateProfileRequest {
  fullName: string;
  phone?: string | null;
}
