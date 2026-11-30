import { useQuery } from '@tanstack/react-query';
import orderService from '../services/orderService';
import { OrderQueryParams } from '../types/order';
import { useAuthStore } from '@/features/authentication/store/authStore';

export const ORDERS_QUERY_KEY = ['customer-orders'];

export function useOrders(params: OrderQueryParams = {}) {
  const { isAuthenticated } = useAuthStore();

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [...ORDERS_QUERY_KEY, params],
    queryFn: () => orderService.getMyOrders(params),
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 2,
  });

  return {
    orders: data?.content ?? [],
    pageNumber: data?.pageNumber ?? 0,
    pageSize: data?.pageSize ?? 10,
    totalElements: data?.totalElements ?? 0,
    totalPages: data?.totalPages ?? 0,
    isLast: data?.isLast ?? true,
    isLoading,
    isFetching,
    isError,
    error,
    refetchOrders: refetch,
  };
}

export function useOrderDetails(orderId: number) {
  const { isAuthenticated } = useAuthStore();

  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['customer-order-detail', orderId],
    queryFn: () => orderService.getMyOrderById(orderId),
    enabled: isAuthenticated && Boolean(orderId),
    staleTime: 1000 * 60 * 2,
    retry: false,
  });

  return {
    order,
    isLoading,
    isError,
    error,
    refetchOrder: refetch,
  };
}

export default useOrders;
