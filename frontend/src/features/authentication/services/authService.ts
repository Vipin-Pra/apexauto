import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import {
  LoginRequest,
  RegisterRequest,
  TokenResponse,
  UserProfile,
  RefreshTokenRequest,
  JwtTokenPayload,
} from '../types/auth';

export const authService = {
  /**
   * Register a new customer
   * POST /api/v1/auth/register
   */
  async register(data: RegisterRequest): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>('/auth/register', data);
    return response.data.data;
  },

  /**
   * Login with email and password
   * POST /api/v1/auth/login
   */
  async login(credentials: LoginRequest): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>('/auth/login', credentials);
    return response.data.data;
  },

  /**
   * Rotate refresh token and get a new access token
   * POST /api/v1/auth/refresh
   */
  async refresh(data: RefreshTokenRequest): Promise<TokenResponse> {
    const response = await apiClient.post<ApiResponse<TokenResponse>>('/auth/refresh', data);
    return response.data.data;
  },

  /**
   * Revoke session on backend
   * POST /api/v1/auth/logout
   */
  async logout(): Promise<void> {
    await apiClient.post<ApiResponse<string>>('/auth/logout');
  },

  /**
   * Fetch current authenticated customer profile
   * GET /api/v1/users/profile
   */
  async getProfile(): Promise<UserProfile> {
    const response = await apiClient.get<ApiResponse<UserProfile>>('/users/profile');
    return response.data.data;
  },
};

/**
 * Decode JWT payload securely in pure browser JavaScript without exposing secret
 */
export function parseJwtPayload(token: string): JwtTokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export default authService;
