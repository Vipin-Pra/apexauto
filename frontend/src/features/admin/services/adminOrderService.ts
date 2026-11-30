import apiClient from '@/services/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { AdminOrder, AdminOrderQueryParams, UpdateOrderStatusRequest } from '../types/adminOrder';
import { CustomerOrder } from '@/features/orders/types/order';

export const adminOrderService = {
  async getOrders(params: AdminOrderQueryParams = {}): Promise<PagedResponse<AdminOrder>> {
    const response = await apiClient.get<ApiResponse<PagedResponse<AdminOrder>>>('/admin/orders', {
      params: {
        orderStatus: params.orderStatus,
        paymentStatus: params.paymentStatus,
        page: params.page ?? 0,
        size: params.size ?? 10,
        sortBy: params.sortBy ?? 'createdAt',
        sortDirection: params.sortDirection ?? 'desc',
      },
    });
    return response.data.data;
  },

  async getOrderById(id: number): Promise<CustomerOrder> {
    const response = await apiClient.get<ApiResponse<CustomerOrder>>(`/admin/orders/${id}`);
    return response.data.data;
  },

  async updateOrderStatus(id: number, request: UpdateOrderStatusRequest): Promise<CustomerOrder> {
    const response = await apiClient.patch<ApiResponse<CustomerOrder>>(`/admin/orders/${id}/status`, request);
    return response.data.data;
  },
};

export default adminOrderService;
