import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useOrderDetails } from '../hooks/useOrders';
import OrderDetails from '../components/OrderDetails';
import OrderSkeleton from '../components/OrderSkeleton';
import AccountNavigation from '@/components/common/AccountNavigation';

export function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);

  const { order, isLoading, isError, error } = useOrderDetails(orderId);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <AccountNavigation currentPath="/orders" />
        </div>

        <div className="lg:col-span-3">
          {isLoading ? (
            <OrderSkeleton />
          ) : isError || !order ? (
            <div className="card-automotive p-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-white">Order Not Found</h2>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {(error as { response?: { data?: { message?: string } } })?.response?.data?.message ||
                  'The requested order could not be found or does not belong to your account.'}
              </p>
              <div className="pt-2">
                <Link
                  to="/orders"
                  className="btn-secondary py-2 px-4 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Order History</span>
                </Link>
              </div>
            </div>
          ) : (
            <OrderDetails order={order} />
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsPage;
