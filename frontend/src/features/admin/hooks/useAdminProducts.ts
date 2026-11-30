import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminProductService from '../services/adminProductService';
import { AdminProductQueryParams, AdminProductRequest } from '../types/adminProduct';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { ADMIN_DASHBOARD_QUERY_KEY } from './useAdminDashboard';

export const ADMIN_PRODUCTS_QUERY_KEY = ['admin-products'];

export function useAdminProducts(params: AdminProductQueryParams = {}) {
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
    queryKey: [...ADMIN_PRODUCTS_QUERY_KEY, params],
    queryFn: () => adminProductService.getAllProducts(params),
    enabled: isAdmin,
    staleTime: 1000 * 60 * 2,
  });

  const createMutation = useMutation({
    mutationFn: (newProduct: AdminProductRequest) => adminProductService.createProduct(newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_PRODUCTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_DASHBOARD_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: AdminProductRequest }) =>
      adminProductService.updateProduct(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ADMIN_PRODUCTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminProductService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADMIN_PRODUCTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ADMIN_DASHBOARD_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  return {
    products: data?.content ?? [],
    pageNumber: data?.pageNumber ?? 0,
    pageSize: data?.pageSize ?? 10,
    totalElements: data?.totalElements ?? 0,
    totalPages: data?.totalPages ?? 0,
    isLast: data?.isLast ?? true,
    isLoading,
    isFetching,
    isError,
    error,
    refetchProducts: refetch,
    createProduct: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updateProduct: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deleteProduct: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}

export function useAdminProductDetails(id?: number) {
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['admin-product-detail', id],
    queryFn: () => adminProductService.getProductById(id!),
    enabled: isAdmin && Boolean(id),
    staleTime: 1000 * 60 * 2,
  });

  return {
    product,
    isLoading,
    isError,
    error,
  };
}

export default useAdminProducts;
