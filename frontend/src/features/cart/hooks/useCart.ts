import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import cartService from '../services/cartService';
import { AddCartItemRequest, UpdateCartItemRequest } from '../types/cart';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { getErrorMessage } from '@/services/api';

export const CART_QUERY_KEY = ['cart'];

export function useCart() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();

  const {
    data: cart,
    isLoading: isLoadingCart,
    isFetching: isFetchingCart,
    error: cartError,
    refetch: refetchCart,
  } = useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: () => cartService.getCart(),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  const addItemMutation = useMutation({
    mutationFn: async (request: AddCartItemRequest) => {
      if (!isAuthenticated) {
        throw new Error('AUTH_REQUIRED');
      }
      return cartService.addItem(request);
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(CART_QUERY_KEY, updatedCart);
      toast.success('Item added to your shopping cart');
    },
    onError: (error) => {
      if (error instanceof Error && error.message === 'AUTH_REQUIRED') {
        toast.info('Please sign in to add items to your cart');
        navigate('/login', { state: { from: location } });
      } else {
        toast.error(getErrorMessage(error));
      }
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: number; quantity: number }) => {
      const request: UpdateCartItemRequest = { quantity };
      return cartService.updateItemQuantity(itemId, request);
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(CART_QUERY_KEY, updatedCart);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: number) => {
      return cartService.removeItem(itemId);
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(CART_QUERY_KEY, updatedCart);
      toast.info('Item removed from cart');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      await cartService.clearCart();
    },
    onSuccess: () => {
      queryClient.setQueryData(CART_QUERY_KEY, {
        id: 0,
        items: [],
        totalItems: 0,
        subtotal: 0,
      });
      toast.info('Shopping cart cleared');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  return {
    cart,
    totalItems: cart?.totalItems ?? 0,
    subtotal: cart?.subtotal ?? 0,
    items: cart?.items ?? [],
    isLoadingCart,
    isFetchingCart,
    cartError,
    refetchCart,
    addItem: addItemMutation.mutateAsync,
    isAddingItem: addItemMutation.isPending,
    updateQuantity: updateQuantityMutation.mutateAsync,
    isUpdatingQuantity: updateQuantityMutation.isPending,
    removeItem: removeItemMutation.mutateAsync,
    isRemovingItem: removeItemMutation.isPending,
    clearCart: clearCartMutation.mutateAsync,
    isClearingCart: clearCartMutation.isPending,
  };
}

export default useCart;
