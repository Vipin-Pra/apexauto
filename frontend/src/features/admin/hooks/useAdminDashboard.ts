import { useQuery } from '@tanstack/react-query';
import adminService from '../services/adminService';
import { useAuthStore } from '@/features/authentication/store/authStore';

export const ADMIN_DASHBOARD_QUERY_KEY = ['admin-dashboard'];

export function useAdminDashboard() {
  const { isAuthenticated, user } = useAuthStore();
  const isAdmin = isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN');

  const {
    data: stats,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ADMIN_DASHBOARD_QUERY_KEY,
    queryFn: () => adminService.getDashboardStatistics(),
    enabled: isAdmin,
    staleTime: 1000 * 60 * 2,
    retry: false,
  });

  return {
    stats,
    isLoading,
    isError,
    error,
    refetchStats: refetch,
  };
}

export default useAdminDashboard;
