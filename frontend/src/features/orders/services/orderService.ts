import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { CustomerOrder, OrderQueryParams } from '../types/order';

export const orderService = {
  /**
   * Get current authenticated customer's paginated orders
   * GET /api/v1/orders
   */
  async getMyOrders(params: OrderQueryParams = {}): Promise<PagedResponse<CustomerOrder>> {
    const { page = 0, size = 10, sortBy = 'createdAt', sortDirection = 'desc' } = params;
    const response = await apiClient.get<ApiResponse<PagedResponse<CustomerOrder>>>('/orders', {
      params: {
        page,
        size,
        sortBy,
        sortDirection,
      },
    });
    return response.data.data;
  },

  /**
   * Get specific customer order details by order ID
   * GET /api/v1/orders/{id}
   */
  async getMyOrderById(id: number): Promise<CustomerOrder> {
    const response = await apiClient.get<ApiResponse<CustomerOrder>>(`/orders/${id}`);
    return response.data.data;
  },
};

export default orderService;
