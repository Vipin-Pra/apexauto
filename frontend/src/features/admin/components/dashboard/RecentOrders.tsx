import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { AdminOrder } from '../../types/adminOrder';
import OrderStatusBadge from '@/features/orders/components/OrderStatusBadge';
import PaymentStatusBadge from '@/features/orders/components/PaymentStatusBadge';
import { formatCurrency, formatDate } from '@/utils/formatters';

interface RecentOrdersProps {
  orders: AdminOrder[];
  isLoading: boolean;
}

export function RecentOrders({ orders, isLoading }: RecentOrdersProps) {
  return (
    <div className="card-automotive p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-500" />
            <span>Recent Customer Orders</span>
          </h2>
          <p className="text-xs text-slate-400">Latest customer order activity awaiting or undergoing fulfillment</p>
        </div>
        <Link
          to="/admin/orders"
          className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
        >
          <span>View All Orders</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-slate-900 rounded-lg animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-400">No customer orders recorded yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/60 text-slate-400 font-semibold border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Order Number</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Fulfillment</th>
                <th className="py-2.5 px-3">Payment</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-white">{order.orderNumber}</td>
                  <td className="py-3 px-3">
                    <div className="text-slate-200 font-medium">{order.customerName || 'Customer'}</div>
                    <div className="text-[10px] text-slate-400 font-mono truncate max-w-[140px]">
                      {order.customerEmail}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-400">{formatDate(order.createdAt)}</td>
                  <td className="py-3 px-3 font-semibold text-white">{formatCurrency(order.totalAmount)}</td>
                  <td className="py-3 px-3">
                    <OrderStatusBadge status={order.orderStatus} />
                  </td>
                  <td className="py-3 px-3">
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      to={`/admin/orders/${order.id}`}
                      className="text-amber-400 hover:text-amber-300 font-semibold text-xs hover:underline"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecentOrders;
