import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { UpdateProfileRequest, UserProfile } from '../types/profile';

export const profileService = {
  /**
   * Get current authenticated customer profile
   * GET /api/v1/users/profile
   */
  async getProfile(): Promise<UserProfile> {
    const response = await apiClient.get<ApiResponse<UserProfile>>('/users/profile');
    return response.data.data;
  },

  /**
   * Update current authenticated customer profile
   * PUT /api/v1/users/profile
   */
  async updateProfile(data: UpdateProfileRequest): Promise<UserProfile> {
    const response = await apiClient.put<ApiResponse<UserProfile>>('/users/profile', data);
    return response.data.data;
  },
};

export default profileService;
