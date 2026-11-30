export type UserRole = 'CUSTOMER' | 'ADMIN' | 'ROLE_CUSTOMER' | 'ROLE_ADMIN';

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  phone?: string | null;
  role: UserRole;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface JwtTokenPayload {
  sub: string;
  role: string;
  userId: number;
  exp: number;
  iat: number;
}
