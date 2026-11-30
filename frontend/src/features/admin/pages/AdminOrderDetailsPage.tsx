import { useParams } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAdminOrderDetails, useAdminOrders } from '../hooks/useAdminOrders';
import AdminOrderDetails from '../components/orders/AdminOrderDetails';
import { OrderStatusType } from '@/features/orders/types/order';

export function AdminOrderDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const orderId = Number(id);

  const { order, isLoading, isError } = useAdminOrderDetails(orderId);
  const { updateStatus, isUpdatingStatus } = useAdminOrders();

  const handleUpdateStatus = async (newStatus: OrderStatusType) => {
    await updateStatus({ id: orderId, request: { orderStatus: newStatus } });
  };

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs text-slate-400">Loading order review details...</span>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="card-automotive p-8 text-center space-y-4 max-w-md mx-auto">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-white">Order Not Found</h2>
        <p className="text-xs text-slate-400">
          The requested administrative order (ID #{orderId}) could not be located in the database.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <AdminOrderDetails
        order={order}
        onUpdateStatus={handleUpdateStatus}
        isUpdatingStatus={isUpdatingStatus}
      />
    </div>
  );
}

export default AdminOrderDetailsPage;
