import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { DashboardStatistics } from '../types/dashboard';

export const adminService = {
  async getDashboardStatistics(): Promise<DashboardStatistics> {
    const response = await apiClient.get<ApiResponse<DashboardStatistics>>('/admin/dashboard');
    return response.data.data;
  },
};

export default adminService;
