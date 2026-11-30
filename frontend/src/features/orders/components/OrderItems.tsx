import React from 'react';
import { Wrench } from 'lucide-react';
import { OrderItem } from '../types/order';

interface OrderItemsProps {
  items: OrderItem[];
}

export function OrderItems({ items }: OrderItemsProps) {
  return (
    <div className="card-automotive p-6 space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
        Purchased Products Snapshot ({items.length})
      </h3>

      <div className="divide-y divide-slate-800">
        {items.map((item) => (
          <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-slate-500">
                <Wrench className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-white truncate" title={item.productName}>
                  {item.productName}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  SKU: <span className="text-slate-300">{item.sku}</span> • Qty: {item.quantity}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="font-mono font-black text-white">
                ${Number(item.lineTotal).toFixed(2)}
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                (${Number(item.unitPrice).toFixed(2)} ea)
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderItems;
