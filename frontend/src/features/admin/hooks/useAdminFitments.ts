import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminFitmentService from '../services/adminFitmentService';
import { useAuthStore } from '@/features/authentication/store/authStore';

export const ADMIN_FITMENTS_QUERY_KEY = ['admin-fitments'];

export function useAdminFitments(productId?: number) {
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

  const {
    data: fitments,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [...ADMIN_FITMENTS_QUERY_KEY, productId],
    queryFn: () => adminFitmentService.getProductFitments(productId!),
    enabled: isAdmin && Boolean(productId),
    staleTime: 1000 * 60 * 2,
  });

  const assignMutation = useMutation({
    mutationFn: ({ productId, vehicleId }: { productId: number; vehicleId: number }) =>
      adminFitmentService.assignFitment(productId, vehicleId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [...ADMIN_FITMENTS_QUERY_KEY, variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['fitments', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['fitment-compatibility'] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: ({ productId, vehicleId }: { productId: number; vehicleId: number }) =>
      adminFitmentService.removeFitment(productId, vehicleId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [...ADMIN_FITMENTS_QUERY_KEY, variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['fitments', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['fitment-compatibility'] });
    },
  });

  return {
    fitments: fitments ?? [],
    isLoading,
    isFetching,
    isError,
    error,
    refetchFitments: refetch,
    assignFitment: assignMutation.mutateAsync,
    isAssigning: assignMutation.isPending,
    removeFitment: removeMutation.mutateAsync,
    isRemoving: removeMutation.isPending,
  };
}

export default useAdminFitments;
