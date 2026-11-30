import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, CreditCard, ShieldCheck } from 'lucide-react';
import { CustomerOrder } from '../types/order';
import OrderStatusBadge from './OrderStatusBadge';
import PaymentStatusBadge from './PaymentStatusBadge';
import OrderTimeline from './OrderTimeline';
import OrderItems from './OrderItems';

interface OrderDetailsProps {
  order: CustomerOrder;
}

export function OrderDetails({ order }: OrderDetailsProps) {
  const formattedDate = new Date(order.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Orders</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-white font-mono">{order.orderNumber}</h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>Placed on {formattedDate}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <OrderStatusBadge status={order.orderStatus} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      {/* Visual Fulfillment Timeline */}
      <OrderTimeline status={order.orderStatus} />

      {/* Grid: Items + Shipping / Payment summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ordered Items Column */}
        <div className="lg:col-span-2 space-y-6">
          <OrderItems items={order.items || []} />
        </div>

        {/* Sidebar: Delivery & Payment Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Totals Breakdown */}
          <div className="card-automotive p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Payment Summary
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Items Subtotal</span>
                <span className="font-mono font-bold">${Number(order.totalAmount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Freight Shipping</span>
                <span className="text-emerald-400 font-medium">Standard Free</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Taxes & Duties</span>
                <span className="text-slate-500 font-mono">$0.00</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  Total Paid
                </span>
                <span className="text-xl font-black text-amber-500 font-mono">
                  ${Number(order.totalAmount).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center gap-2 text-[11px] text-slate-400">
              <CreditCard className="w-3.5 h-3.5 text-amber-500" />
              <span>Stripe Hosted Payment</span>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="card-automotive p-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Shipping Address Snapshot</span>
            </h3>
            <p className="text-xs text-slate-200 font-mono leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800">
              {order.shippingAddress}
            </p>
          </div>

          {/* Security Guarantee Note */}
          <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Historical snapshot locked upon checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
