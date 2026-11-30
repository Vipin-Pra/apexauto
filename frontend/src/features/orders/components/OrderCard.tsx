import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import { CustomerOrder } from '../types/order';
import OrderStatusBadge from './OrderStatusBadge';
import PaymentStatusBadge from './PaymentStatusBadge';

interface OrderCardProps {
  order: CustomerOrder;
}

export function OrderCard({ order }: OrderCardProps) {
  const formattedDate = new Date(order.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="card-automotive p-5 space-y-4 hover:border-amber-500/40 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <div className="text-[10px] uppercase font-bold text-slate-500">Order Reference</div>
          <div className="text-sm font-bold text-white font-mono">{order.orderNumber}</div>
        </div>

        <div className="flex items-center gap-2">
          <OrderStatusBadge status={order.orderStatus} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Placed on {formattedDate}</span>
            <span>•</span>
            <span>{order.items?.length || 0} {(order.items?.length || 0) === 1 ? 'part' : 'parts'}</span>
          </div>
          <div className="text-slate-300 font-mono text-[11px] truncate max-w-md">
            Shipped to: {order.shippingAddress}
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-slate-500">Order Total</div>
            <div className="text-base font-black text-amber-500 font-mono">
              ${Number(order.totalAmount).toFixed(2)}
            </div>
          </div>

          <Link
            to={`/orders/${order.id}`}
            className="btn-secondary py-1.5 px-3 text-xs font-semibold flex items-center gap-1"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderCard;
