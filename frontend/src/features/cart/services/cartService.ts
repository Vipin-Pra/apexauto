import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { AddCartItemRequest, Cart, UpdateCartItemRequest } from '../types/cart';

export const cartService = {
  /**
   * Get authenticated customer's shopping cart
   * GET /api/v1/cart
   */
  async getCart(): Promise<Cart> {
    const response = await apiClient.get<ApiResponse<Cart>>('/cart');
    return response.data.data;
  },

  /**
   * Add item to shopping cart
   * POST /api/v1/cart/items
   */
  async addItem(request: AddCartItemRequest): Promise<Cart> {
    const response = await apiClient.post<ApiResponse<Cart>>('/cart/items', request);
    return response.data.data;
  },

  /**
   * Update cart item quantity
   * PUT /api/v1/cart/items/{itemId}
   */
  async updateItemQuantity(itemId: number, request: UpdateCartItemRequest): Promise<Cart> {
    const response = await apiClient.put<ApiResponse<Cart>>(`/cart/items/${itemId}`, request);
    return response.data.data;
  },

  /**
   * Remove item from shopping cart
   * DELETE /api/v1/cart/items/{itemId}
   */
  async removeItem(itemId: number): Promise<Cart> {
    const response = await apiClient.delete<ApiResponse<Cart>>(`/cart/items/${itemId}`);
    return response.data.data;
  },

  /**
   * Clear all items from shopping cart
   * DELETE /api/v1/cart
   */
  async clearCart(): Promise<void> {
    await apiClient.delete<ApiResponse<string>>('/cart');
  },
};

export default cartService;
