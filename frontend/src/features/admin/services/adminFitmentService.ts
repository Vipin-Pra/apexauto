import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { AdminFitment } from '../types/adminFitment';

export const adminFitmentService = {
  async getProductFitments(productId: number): Promise<AdminFitment[]> {
    const response = await apiClient.get<ApiResponse<AdminFitment[]>>(`/admin/products/${productId}/fitments`);
    return response.data.data;
  },

  async assignFitment(productId: number, vehicleId: number): Promise<AdminFitment> {
    const response = await apiClient.post<ApiResponse<AdminFitment>>(
      `/admin/products/${productId}/fitments/${vehicleId}`
    );
    return response.data.data;
  },

  async removeFitment(productId: number, vehicleId: number): Promise<void> {
    await apiClient.delete<ApiResponse<string>>(`/admin/products/${productId}/fitments/${vehicleId}`);
  },
};

export default adminFitmentService;
