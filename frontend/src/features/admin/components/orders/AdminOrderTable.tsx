import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Loader2, ShoppingBag, X } from 'lucide-react';
import { AdminOrder } from '../../types/adminOrder';
import OrderStatusBadge from '@/features/orders/components/OrderStatusBadge';
import PaymentStatusBadge from '@/features/orders/components/PaymentStatusBadge';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { OrderStatusType, PaymentStatusType } from '@/features/orders/types/order';

interface AdminOrderTableProps {
  orders: AdminOrder[];
  isLoading: boolean;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  selectedOrderStatus?: OrderStatusType;
  selectedPaymentStatus?: PaymentStatusType;
  onStatusFilterChange: (status?: OrderStatusType) => void;
  onPaymentFilterChange: (payment?: PaymentStatusType) => void;
}

export function AdminOrderTable({
  orders,
  isLoading,
  pageNumber,
  totalPages,
  totalElements,
  onPageChange,
  selectedOrderStatus,
  selectedPaymentStatus,
  onStatusFilterChange,
  onPaymentFilterChange,
}: AdminOrderTableProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = orders.filter((o) => {
    return (
      searchQuery === '' ||
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.customerEmail && o.customerEmail.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (o.customerName && o.customerName.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order #, customer, email..."
              className="input-automotive w-full pl-9 pr-8 text-xs py-2"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Fulfillment Status Filter */}
          <select
            value={selectedOrderStatus || ''}
            onChange={(e) =>
              onStatusFilterChange(e.target.value ? (e.target.value as OrderStatusType) : undefined)
            }
            className="input-automotive text-xs py-2 px-3"
          >
            <option value="">All Fulfillment Statuses</option>
            <option value="PENDING">PENDING</option>
            <option value="PROCESSING">PROCESSING</option>
            <option value="SHIPPED">SHIPPED</option>
            <option value="DELIVERED">DELIVERED</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="EXPIRED">EXPIRED</option>
          </select>

          {/* Payment Status Filter */}
          <select
            value={selectedPaymentStatus || ''}
            onChange={(e) =>
              onPaymentFilterChange(e.target.value ? (e.target.value as PaymentStatusType) : undefined)
            }
            className="input-automotive text-xs py-2 px-3"
          >
            <option value="">All Payment Statuses</option>
            <option value="PAID">PAID</option>
            <option value="PENDING">PENDING</option>
            <option value="FAILED">FAILED</option>
            <option value="REFUNDED">REFUNDED</option>
          </select>
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="card-automotive overflow-hidden">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-7 h-7 text-amber-500 animate-spin" />
            <span className="text-xs text-slate-400">Loading customer orders...</span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="text-sm font-bold text-white">No orders found</div>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No customer orders match your query or filter parameters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Order Number</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Items</th>
                  <th className="py-3 px-3">Total Amount</th>
                  <th className="py-3 px-3">Fulfillment Status</th>
                  <th className="py-3 px-3">Payment Status</th>
                  <th className="py-3 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-white">{order.orderNumber}</td>
                    <td className="py-3 px-3">
                      <div className="text-slate-200 font-medium">{order.customerName || 'Customer'}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[150px]">
                        {order.customerEmail}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{formatDate(order.createdAt)}</td>
                    <td className="py-3 px-3 text-slate-300">{order.itemsCount} items</td>
                    <td className="py-3 px-3 font-semibold text-white">{formatCurrency(order.totalAmount)}</td>
                    <td className="py-3 px-3">
                      <OrderStatusBadge status={order.orderStatus} />
                    </td>
                    <td className="py-3 px-3">
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/admin/orders/${order.id}`}
                        className="btn-secondary py-1.5 px-3 text-xs font-semibold inline-flex items-center"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Server Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div>
              Total Orders: <span className="font-bold text-white">{totalElements}</span> (Page {pageNumber + 1} of{' '}
              {totalPages})
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onPageChange(pageNumber - 1)}
                disabled={pageNumber === 0}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(pageNumber + 1)}
                disabled={pageNumber >= totalPages - 1}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrderTable;
