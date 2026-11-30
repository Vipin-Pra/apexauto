import React, { useState } from 'react';
import { Loader2, RefreshCw, AlertCircle, ShieldAlert } from 'lucide-react';
import { CustomerOrder, OrderStatusType } from '@/features/orders/types/order';

interface OrderStatusFormProps {
  order: CustomerOrder;
  onUpdateStatus: (newStatus: OrderStatusType) => Promise<unknown>;
  isUpdating: boolean;
}

export function OrderStatusForm({ order, onUpdateStatus, isUpdating }: OrderStatusFormProps) {
  const [targetStatus, setTargetStatus] = useState<OrderStatusType>(order.orderStatus);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isTerminal = order.orderStatus === 'DELIVERED' || order.orderStatus === 'CANCELLED';
  const isUnpaid = order.paymentStatus !== 'PAID';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Frontend validation guard reflecting backend business rules
    if (isUnpaid && (targetStatus === 'PROCESSING' || targetStatus === 'SHIPPED' || targetStatus === 'DELIVERED')) {
      setErrorMessage(
        'Payment Safety Rule: Cannot transition an unpaid order to a fulfilled status without verified Stripe payment.'
      );
      return;
    }

    if (isTerminal) {
      setErrorMessage(`Order is in a terminal status (${order.orderStatus}) and cannot be modified.`);
      return;
    }

    try {
      await onUpdateStatus(targetStatus);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to update order status. Please verify permitted transitions.';
      setErrorMessage(msg);
    }
  };

  return (
    <div className="card-automotive p-5 space-y-4 border-slate-700">
      <div className="border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-amber-500" />
          <span>Update Fulfillment Status</span>
        </h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Transition customer order through the fulfillment pipeline.
        </p>
      </div>

      {isTerminal ? (
        <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-400">
          <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            This order has reached a terminal status (<strong className="text-white">{order.orderStatus}</strong>)
            and is locked from further status adjustments.
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Fulfillment Stage</label>
            <select
              value={targetStatus}
              onChange={(e) => setTargetStatus(e.target.value as OrderStatusType)}
              disabled={isUpdating}
              className="input-automotive w-full text-xs py-2"
            >
              <option value="PROCESSING">PROCESSING (Packaging & Fitment Verification)</option>
              <option value="SHIPPED">SHIPPED (In Transit)</option>
              <option value="DELIVERED">DELIVERED (Fulfilled)</option>
              <option value="CANCELLED">CANCELLED (Void / Cancel)</option>
            </select>
          </div>

          {/* Payment Safety Disclaimer */}
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300/90 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <span>
              <strong>Payment Safety Guard:</strong> Fulfillment status does not alter payment status. Stripe
              webhook is the single authoritative source of truth for payment verification.
            </span>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isUpdating || targetStatus === order.orderStatus}
              className="btn-primary py-2 px-5 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              {isUpdating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Update Fulfillment</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default OrderStatusForm;
