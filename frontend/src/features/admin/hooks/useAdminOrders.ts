import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminOrderService from '../services/adminOrderService';
import { AdminOrderQueryParams, UpdateOrderStatusRequest } from '../types/adminOrder';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { ADMIN_DASHBOARD_QUERY_KEY } from './useAdminDashboard';

export const ADMIN_ORDERS_QUERY_KEY = ['admin-orders'];

export function useAdminOrders(params: AdminOrderQueryParams = {}) {
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [...ADMIN_ORDERS_QUERY_KEY, params],
    queryFn: () => adminOrderService.getOrders(params),
    enabled: isAdmin,
    staleTime: 1000 * 60 * 2,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, request }: { id: number; request: UpdateOrderStatusRequest }) =>
      adminOrderService.updateOrderStatus(id, request),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ADMIN_ORDERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['admin-order-detail', variables.id] });
      queryClient.invalidateQueries({ queryKey: ADMIN_DASHBOARD_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['customer-orders'] });
    },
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
    updateStatus: updateStatusMutation.mutateAsync,
    isUpdatingStatus: updateStatusMutation.isPending,
  };
}

export function useAdminOrderDetails(id?: number) {
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['admin-order-detail', id],
    queryFn: () => adminOrderService.getOrderById(id!),
    enabled: isAdmin && Boolean(id),
    staleTime: 1000 * 60 * 2,
  });

  return {
    order,
    isLoading,
    isError,
    error,
    refetchOrder: refetch,
  };
}

export default useAdminOrders;
