import { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import paymentService from '../services/paymentService';
import { CART_QUERY_KEY } from '@/features/cart/hooks/useCart';

export function usePaymentStatus(orderIdParam?: number | null) {
  const queryClient = useQueryClient();
  const [pollCount, setPollCount] = useState(0);
  const maxPolls = 5;

  const {
    data: order,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['order-payment-status', orderIdParam ?? 'latest'],
    queryFn: async () => {
      if (orderIdParam) {
        return paymentService.getOrderById(orderIdParam);
      }
      return paymentService.getLatestOrder();
    },
    refetchInterval: (query) => {
      const currentOrder = query.state.data;
      // Stop polling once terminal state is reached (PAID, FAILED, CANCELLED, EXPIRED) or max attempts
      if (!currentOrder) return false;
      if (currentOrder.paymentStatus === 'PAID') return false;
      if (currentOrder.paymentStatus === 'FAILED') return false;
      if (pollCount >= maxPolls) return false;
      return 3000; // 3 seconds interval
    },
  });

  // Track polling count
  useEffect(() => {
    if (order && (order.paymentStatus === 'UNPAID' || order.paymentStatus === 'PENDING')) {
      if (pollCount < maxPolls) {
        setPollCount((prev) => prev + 1);
      }
    }
  }, [order?.paymentStatus]);

  // Synchronize cart after verified payment
  useEffect(() => {
    if (order && order.paymentStatus === 'PAID') {
      // Invalidate cart query so it refetches the emptied cart from MySQL
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      sessionStorage.removeItem('pendingOrderId');
      sessionStorage.removeItem('pendingOrderNumber');
    }
  }, [order?.paymentStatus, queryClient]);

  const isConfirmed = order?.paymentStatus === 'PAID';
  const isPending = !isConfirmed && (order?.paymentStatus === 'PENDING' || order?.paymentStatus === 'UNPAID');
  const isFailed = order?.paymentStatus === 'FAILED' || order?.orderStatus === 'EXPIRED' || order?.orderStatus === 'CANCELLED';

  return {
    order,
    isLoading,
    isError,
    error,
    isConfirmed,
    isPending,
    isFailed,
    pollCount,
    maxPolls,
    refetchStatus: () => refetch(),
  };
}

export default usePaymentStatus;
