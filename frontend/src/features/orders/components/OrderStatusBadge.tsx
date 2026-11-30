import React from 'react';
import { Clock, CheckCircle, Truck, Package, XCircle, AlertTriangle } from 'lucide-react';
import { OrderStatusType } from '../types/order';

interface OrderStatusBadgeProps {
  status: OrderStatusType;
  className?: string;
}

export function OrderStatusBadge({ status, className = '' }: OrderStatusBadgeProps) {
  const configs: Record<
    OrderStatusType,
    { label: string; icon: React.ElementType; classes: string }
  > = {
    PENDING: {
      label: 'Order Placed',
      icon: Clock,
      classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    PROCESSING: {
      label: 'Processing',
      icon: Package,
      classes: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
    SHIPPED: {
      label: 'Shipped & En Route',
      icon: Truck,
      classes: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    },
    DELIVERED: {
      label: 'Delivered',
      icon: CheckCircle,
      classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    CANCELLED: {
      label: 'Cancelled',
      icon: XCircle,
      classes: 'bg-red-500/10 text-red-400 border-red-500/20',
    },
    EXPIRED: {
      label: 'Expired',
      icon: AlertTriangle,
      classes: 'bg-slate-800 text-slate-400 border-slate-700',
    },
  };

  const config = configs[status] || configs.PENDING;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.classes} ${className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{config.label}</span>
    </span>
  );
}

export default OrderStatusBadge;
