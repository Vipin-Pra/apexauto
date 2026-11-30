import React, { useState } from 'react';
import { Wrench } from 'lucide-react';
import { CartItem } from '@/features/cart/types/cart';

interface CheckoutItemProps {
  item: CartItem;
}

export function CheckoutItem({ item }: CheckoutItemProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-800/80 last:border-0">
      <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
        {item.imageUrl && !imageError ? (
          <img
            src={item.imageUrl}
            alt={item.productName}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <Wrench className="w-5 h-5 text-slate-600" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-white truncate" title={item.productName}>
          {item.productName}
        </h4>
        <div className="text-[10px] text-slate-400 font-mono">
          SKU: {item.sku} • Qty: {item.quantity}
        </div>
      </div>

      <div className="text-right">
        <div className="text-xs font-bold text-white font-mono">
          ${Number(item.itemSubtotal).toFixed(2)}
        </div>
        <div className="text-[10px] text-slate-400 font-mono">
          (${Number(item.unitPrice).toFixed(2)} ea)
        </div>
      </div>
    </div>
  );
}

export default CheckoutItem;
