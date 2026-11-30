import { Link } from 'react-router-dom';
import { ArrowLeft, User, MapPin, CreditCard, ShieldCheck } from 'lucide-react';
import { CustomerOrder, OrderStatusType } from '@/features/orders/types/order';
import OrderStatusBadge from '@/features/orders/components/OrderStatusBadge';
import PaymentStatusBadge from '@/features/orders/components/PaymentStatusBadge';
import OrderTimeline from '@/features/orders/components/OrderTimeline';
import OrderItems from '@/features/orders/components/OrderItems';
import OrderStatusForm from './OrderStatusForm';
import { formatCurrency, formatDate } from '@/utils/formatters';

interface AdminOrderDetailsProps {
  order: CustomerOrder;
  onUpdateStatus: (newStatus: OrderStatusType) => Promise<unknown>;
  isUpdatingStatus: boolean;
}

export function AdminOrderDetails({
  order,
  onUpdateStatus,
  isUpdatingStatus,
}: AdminOrderDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="card-automotive p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link
                to="/admin/orders"
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 mr-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Orders</span>
              </Link>
              <h1 className="text-lg font-bold text-white font-mono">{order.orderNumber}</h1>
            </div>
            <p className="text-xs text-slate-400">Created: {formatDate(order.createdAt)}</p>
          </div>

          <div className="flex items-center gap-2">
            <OrderStatusBadge status={order.orderStatus} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        {/* 3-Col Meta Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Customer */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <User className="w-4 h-4 text-amber-500" />
              <span>Customer Account</span>
            </div>
            <div className="text-xs text-slate-200">
              <div className="font-bold text-white">Verified Customer</div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">Order ID #{order.id}</div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Shipping Destination</span>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed">{order.shippingAddress}</div>
          </div>

          {/* Payment Snapshot */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <CreditCard className="w-4 h-4 text-indigo-400" />
              <span>Payment Details</span>
            </div>
            <div className="text-xs text-slate-200">
              <div className="text-lg font-black text-white">{formatCurrency(order.totalAmount)}</div>
              <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Stripe Hosted Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fulfillment Timeline */}
      <OrderTimeline status={order.orderStatus} />

      {/* Grid: Order Items & Status Transition Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <OrderItems items={order.items} />
        </div>
        <div className="lg:col-span-1">
          <OrderStatusForm
            order={order}
            onUpdateStatus={onUpdateStatus}
            isUpdating={isUpdatingStatus}
          />
        </div>
      </div>
    </div>
  );
}

export default AdminOrderDetails;
