import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { AdminProduct } from '../types/adminProduct';
import { InventoryQueryParams } from '../types/inventory';

export const inventoryService = {
  async getInventory(params: InventoryQueryParams = {}): Promise<PagedResponse<AdminProduct>> {
    const response = await apiClient.get<ApiResponse<PagedResponse<AdminProduct>>>('/admin/products', {
      params: {
        page: params.page ?? 0,
        size: params.size ?? 10,
        sortBy: params.sortBy ?? 'stockQuantity',
        sortDirection: params.sortDirection ?? 'asc',
      },
    });
    return response.data.data;
  },

  async updateStock(id: number, stockQuantity: number): Promise<AdminProduct> {
    const response = await apiClient.patch<ApiResponse<AdminProduct>>(`/admin/products/${id}/stock`, {
      stockQuantity,
    });
    return response.data.data;
  },
};

export default inventoryService;
