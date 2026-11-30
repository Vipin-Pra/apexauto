import React from 'react';
import { CheckCircle2, Clock, XCircle, RotateCcw } from 'lucide-react';
import { PaymentStatusType } from '../types/order';

interface PaymentStatusBadgeProps {
  status: PaymentStatusType;
  className?: string;
}

export function PaymentStatusBadge({ status, className = '' }: PaymentStatusBadgeProps) {
  const configs: Record<
    PaymentStatusType,
    { label: string; icon: React.ElementType; classes: string }
  > = {
    PAID: {
      label: 'Paid (Stripe)',
      icon: CheckCircle2,
      classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    PENDING: {
      label: 'Payment Pending',
      icon: Clock,
      classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    UNPAID: {
      label: 'Unpaid',
      icon: Clock,
      classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    FAILED: {
      label: 'Payment Failed',
      icon: XCircle,
      classes: 'bg-red-500/10 text-red-400 border-red-500/20',
    },
    REFUNDED: {
      label: 'Refunded',
      icon: RotateCcw,
      classes: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    },
  };

  const config = configs[status] || configs.UNPAID;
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

export default PaymentStatusBadge;
