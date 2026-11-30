import { useState } from 'react';
import useAdminOrders from '../hooks/useAdminOrders';
import AdminOrderTable from '../components/orders/AdminOrderTable';
import { OrderStatusType, PaymentStatusType } from '@/features/orders/types/order';

export function AdminOrdersPage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [orderStatus, setOrderStatus] = useState<OrderStatusType | undefined>(undefined);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatusType | undefined>(undefined);

  const {
    orders,
    isLoading,
    pageNumber,
    totalPages,
    totalElements,
  } = useAdminOrders({
    page: currentPage,
    size: 10,
    orderStatus,
    paymentStatus,
    sortBy: 'createdAt',
    sortDirection: 'desc',
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">Customer Order Fulfillment</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Process customer orders, review payment confirmations, and advance fulfillment stages.
        </p>
      </div>

      <AdminOrderTable
        orders={orders}
        isLoading={isLoading}
        pageNumber={pageNumber}
        totalPages={totalPages}
        totalElements={totalElements}
        onPageChange={setCurrentPage}
        selectedOrderStatus={orderStatus}
        selectedPaymentStatus={paymentStatus}
        onStatusFilterChange={(status) => {
          setOrderStatus(status);
          setCurrentPage(0);
        }}
        onPaymentFilterChange={(payment) => {
          setPaymentStatus(payment);
          setCurrentPage(0);
        }}
      />
    </div>
  );
}

export default AdminOrdersPage;
