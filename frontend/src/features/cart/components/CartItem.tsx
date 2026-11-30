import React, { useState } from 'react';
import { Trash2, Wrench, Loader2 } from 'lucide-react';
import { CartItem as CartItemType } from '../types/cart';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (itemId: number, newQuantity: number) => Promise<unknown>;
  onRemove: (itemId: number) => Promise<unknown>;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const [imageError, setImageError] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const handleQuantityChange = async (newQty: number) => {
    if (newQty < 1 || isUpdating) return;
    setIsUpdating(true);
    try {
      await onUpdateQuantity(item.id, newQty);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    if (isRemoving) return;
    setIsRemoving(true);
    try {
      await onRemove(item.id);
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div className="card-automotive p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all">
      {/* Product Image & Info */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="w-16 h-16 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
          {item.imageUrl && !imageError ? (
            <img
              src={item.imageUrl}
              alt={item.productName}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <Wrench className="w-7 h-7 text-slate-600" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-white truncate" title={item.productName}>
            {item.productName}
          </h3>
          <div className="text-[11px] font-mono text-slate-400 mt-0.5">
            SKU: <span className="text-slate-200">{item.sku}</span>
          </div>
          <div className="text-xs font-semibold text-amber-500 mt-1">
            ${Number(item.unitPrice).toFixed(2)} each
          </div>
        </div>
      </div>

      {/* Quantity Stepper & Subtotal */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800">
        {/* Quantity Controls */}
        <div className="flex items-center border border-slate-800 rounded-lg bg-slate-900 overflow-hidden">
          <button
            type="button"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1 || isUpdating}
            className="px-2.5 py-1 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="px-2.5 py-1 text-xs font-bold text-white min-w-[28px] text-center font-mono">
            {isUpdating ? <Loader2 className="w-3 h-3 animate-spin mx-auto" /> : item.quantity}
          </span>
          <button
            type="button"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={isUpdating}
            className="px-2.5 py-1 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Item Subtotal */}
        <div className="text-right min-w-[80px]">
          <div className="text-sm font-black text-white font-mono">
            ${Number(item.itemSubtotal).toFixed(2)}
          </div>
        </div>

        {/* Delete Item Button */}
        <button
          type="button"
          onClick={handleRemove}
          disabled={isRemoving}
          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-40"
          title="Remove item"
          aria-label="Remove item"
        >
          {isRemoving ? (
            <Loader2 className="w-4 h-4 animate-spin text-red-400" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}

export default CartItem;
