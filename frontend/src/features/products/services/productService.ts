import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { 
  ProductDetails, 
  ProductSummary, 
  ProductFilterParams, 
  ProductFitment, 
  CompatibilityCheckResult 
} from '../types/product';

export const productService = {
  async getProducts(params: ProductFilterParams = {}): Promise<PagedResponse<ProductSummary>> {
    const response = await apiClient.get<ApiResponse<PagedResponse<ProductSummary>>>('/products', {
      params: {
        query: params.query || undefined,
        category: params.category || undefined,
        activeOnly: true,
        page: params.page ?? 0,
        size: params.size ?? 12,
        sortBy: params.sortBy || 'id',
        sortDirection: params.sortDirection || 'asc',
      },
    });
    return response.data.data;
  },

  async getProductsByFitment(params: ProductFilterParams): Promise<PagedResponse<ProductSummary>> {
    const response = await apiClient.get<ApiResponse<PagedResponse<ProductSummary>>>('/products/fitment', {
      params: {
        vehicleId: params.vehicleId || undefined,
        year: params.year || undefined,
        make: params.make || undefined,
        model: params.model || undefined,
        submodel: params.submodel || undefined,
        engine: params.engine || undefined,
        activeOnly: true,
        page: params.page ?? 0,
        size: params.size ?? 12,
        sortBy: params.sortBy || 'id',
        sortDirection: params.sortDirection || 'asc',
      },
    });
    return response.data.data;
  },

  async getProductById(id: number): Promise<ProductDetails> {
    const response = await apiClient.get<ApiResponse<ProductDetails>>(`/products/${id}`);
    return response.data.data;
  },

  async checkCompatibility(productId: number, vehicleId: number): Promise<CompatibilityCheckResult> {
    const response = await apiClient.get<ApiResponse<CompatibilityCheckResult>>('/fitments/check', {
      params: { productId, vehicleId },
    });
    return response.data.data;
  },

  async getCompatibleVehicles(productId: number): Promise<ProductFitment[]> {
    const response = await apiClient.get<ApiResponse<ProductFitment[]>>(`/fitments/product/${productId}`);
    return response.data.data;
  },
};

export default productService;
