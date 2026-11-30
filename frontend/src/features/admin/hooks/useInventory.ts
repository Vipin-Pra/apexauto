import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import inventoryService from '../services/inventoryService';
import { InventoryQueryParams } from '../types/inventory';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { ADMIN_PRODUCTS_QUERY_KEY } from './useAdminProducts';
import { ADMIN_DASHBOARD_QUERY_KEY } from './useAdminDashboard';

export const INVENTORY_QUERY_KEY = ['admin-inventory'];

export function useInventory(params: InventoryQueryParams = {}) {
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
    queryKey: [...INVENTORY_QUERY_KEY, params],
    queryFn: () => inventoryService.getInventory(params),
    enabled: isAdmin,
    staleTime: 1000 * 60 * 2,
  });

  const updateStockMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      inventoryService.updateStock(id, quantity),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: INVENTORY_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_PRODUCTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_DASHBOARD_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  return {
    items: data?.content ?? [],
    pageNumber: data?.pageNumber ?? 0,
    pageSize: data?.pageSize ?? 10,
    totalElements: data?.totalElements ?? 0,
    totalPages: data?.totalPages ?? 0,
    isLast: data?.isLast ?? true,
    isLoading,
    isFetching,
    isError,
    error,
    refetchInventory: refetch,
    updateStock: updateStockMutation.mutateAsync,
    isUpdatingStock: updateStockMutation.isPending,
  };
}

export default useInventory;
