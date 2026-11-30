import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { AdminProduct, AdminProductRequest, AdminProductQueryParams } from '../types/adminProduct';

export const adminProductService = {
  async getAllProducts(params: AdminProductQueryParams = {}): Promise<PagedResponse<AdminProduct>> {
    const response = await apiClient.get<ApiResponse<PagedResponse<AdminProduct>>>('/admin/products', {
      params: {
        page: params.page ?? 0,
        size: params.size ?? 10,
        sortBy: params.sortBy ?? 'id',
        sortDirection: params.sortDirection ?? 'desc',
      },
    });
    return response.data.data;
  },

  async getProductById(id: number): Promise<AdminProduct> {
    const response = await apiClient.get<ApiResponse<AdminProduct>>(`/products/${id}`);
    return response.data.data;
  },

  async createProduct(request: AdminProductRequest): Promise<AdminProduct> {
    const response = await apiClient.post<ApiResponse<AdminProduct>>('/admin/products', request);
    return response.data.data;
  },

  async updateProduct(id: number, request: AdminProductRequest): Promise<AdminProduct> {
    const response = await apiClient.put<ApiResponse<AdminProduct>>(`/admin/products/${id}`, request);
    return response.data.data;
  },

  async deleteProduct(id: number): Promise<AdminProduct> {
    const response = await apiClient.delete<ApiResponse<AdminProduct>>(`/admin/products/${id}`);
    return response.data.data;
  },

  async updateProductStock(id: number, stockQuantity: number): Promise<AdminProduct> {
    const response = await apiClient.patch<ApiResponse<AdminProduct>>(`/admin/products/${id}/stock`, {
      stockQuantity,
    });
    return response.data.data;
  },
};

export default adminProductService;
