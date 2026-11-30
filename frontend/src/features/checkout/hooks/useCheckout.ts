import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import checkoutService from '../services/checkoutService';
import { CreateCheckoutRequest } from '../types/checkout';
import { getErrorMessage } from '@/services/api';

export function useCheckout() {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const mutation = useMutation({
    mutationFn: async (request: CreateCheckoutRequest) => {
      return checkoutService.createSession(request);
    },
    onSuccess: (data) => {
      if (data?.checkoutUrl) {
        setIsRedirecting(true);
        toast.success('Redirecting to Stripe Hosted Checkout...');
        // Save order reference in sessionStorage for recovery on success
        if (data.orderId) {
          sessionStorage.setItem('pendingOrderId', String(data.orderId));
        }
        if (data.orderNumber) {
          sessionStorage.setItem('pendingOrderNumber', data.orderNumber);
        }
        // Redirect browser to validated Stripe session URL
        window.location.href = data.checkoutUrl;
      } else {
        toast.error('Unable to initialize payment session. Please try again.');
      }
    },
    onError: (error) => {
      setIsRedirecting(false);
      toast.error(getErrorMessage(error));
    },
  });

  return {
    initiateCheckout: mutation.mutateAsync,
    isSubmitting: mutation.isPending || isRedirecting,
    error: mutation.error,
  };
}

export default useCheckout;
