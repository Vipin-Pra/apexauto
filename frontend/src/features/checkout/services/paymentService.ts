import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { OrderDetail } from '../types/payment';

export const paymentService = {
  /**
   * Get specific customer order details by order ID
   * GET /api/v1/orders/{id}
   */
  async getOrderById(orderId: number): Promise<OrderDetail> {
    const response = await apiClient.get<ApiResponse<OrderDetail>>(`/orders/${orderId}`);
    return response.data.data;
  },

  /**
   * Get the customer's most recent order
   * GET /api/v1/orders?page=0&size=1&sortBy=createdAt&sortDirection=desc
   */
  async getLatestOrder(): Promise<OrderDetail | null> {
    const response = await apiClient.get<ApiResponse<PagedResponse<OrderDetail>>>(
      '/orders?page=0&size=1&sortBy=createdAt&sortDirection=desc'
    );
    const content = response.data.data?.content;
    return content && content.length > 0 ? content[0] : null;
  },
};

export default paymentService;
