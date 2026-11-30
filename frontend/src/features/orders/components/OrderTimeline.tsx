import React from 'react';
import { Check, Clock, Package, Truck, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { OrderStatusType } from '../types/order';

interface OrderTimelineProps {
  status: OrderStatusType;
}

export function OrderTimeline({ status }: OrderTimelineProps) {
  const isTerminalFailure = status === 'CANCELLED' || status === 'EXPIRED';

  if (isTerminalFailure) {
    return (
      <div className="card-automotive p-5 border-red-500/30 bg-red-950/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
            {status === 'CANCELLED' ? <XCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          </div>
          <div>
            <div className="text-sm font-bold text-red-400">
              Order {status === 'CANCELLED' ? 'Cancelled' : 'Expired'}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              This order has been terminated. Reserved parts inventory was released back to the catalog.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const steps: { key: OrderStatusType; label: string; icon: React.ElementType }[] = [
    { key: 'PENDING', label: 'Order Placed', icon: Clock },
    { key: 'PROCESSING', label: 'Packed & Verified', icon: Package },
    { key: 'SHIPPED', label: 'Dispatched', icon: Truck },
    { key: 'DELIVERED', label: 'Delivered', icon: CheckCircle2 },
  ];

  const statusWeights: Record<string, number> = {
    PENDING: 1,
    PROCESSING: 2,
    SHIPPED: 3,
    DELIVERED: 4,
  };

  const currentWeight = statusWeights[status] || 1;

  return (
    <div className="card-automotive p-6 space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Order Fulfillment Status</h3>
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const stepWeight = statusWeights[step.key];
          const isCompleted = stepWeight < currentWeight;
          const isCurrent = stepWeight === currentWeight;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.key}>
              <div className="flex flex-col items-center text-center max-w-[90px]">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                    isCompleted
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : isCurrent
                      ? 'bg-amber-500 text-slate-950 font-black shadow-lg shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-500 border border-slate-800'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Icon className="w-4 h-4" />}
                </div>
                <div className="mt-2">
                  <div
                    className={`text-[11px] font-bold ${
                      isCurrent ? 'text-amber-400' : isCompleted ? 'text-white' : 'text-slate-500'
                    }`}
                  >
                    {step.label}
                  </div>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-2 -mt-6 transition-colors ${
                    stepWeight < currentWeight ? 'bg-emerald-500/50' : 'bg-slate-800'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default OrderTimeline;
