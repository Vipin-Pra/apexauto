import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { CheckoutSessionResponse, CreateCheckoutRequest } from '../types/checkout';

export const checkoutService = {
  /**
   * Initiate Stripe checkout session and pending order
   * POST /api/v1/checkout/session
   */
  async createSession(request: CreateCheckoutRequest): Promise<CheckoutSessionResponse> {
    const response = await apiClient.post<ApiResponse<CheckoutSessionResponse>>(
      '/checkout/session',
      request
    );
    return response.data.data;
  },
};

export default checkoutService;
