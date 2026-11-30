import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Trash2 } from 'lucide-react';

interface CartSummaryProps {
  subtotal: number;
  totalItems: number;
  onClearCart?: () => Promise<unknown>;
  isClearing?: boolean;
}

export function CartSummary({
  subtotal,
  totalItems,
  onClearCart,
  isClearing = false,
}: CartSummaryProps) {
  return (
    <div className="card-automotive p-6 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-base font-bold text-white uppercase tracking-wider">Order Summary</h2>
        <p className="text-xs text-slate-400 mt-1">
          Review totals calculated by the server before checkout.
        </p>
      </div>

      <div className="space-y-3 text-xs">
        <div className="flex justify-between text-slate-300">
          <span>Items ({totalItems})</span>
          <span className="font-mono font-semibold">${Number(subtotal).toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Shipping & Delivery</span>
          <span className="text-amber-500 font-medium">Calculated at Checkout</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Estimated Sales Tax</span>
          <span className="text-slate-500 font-mono">$0.00</span>
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
          <span className="text-sm font-bold text-white uppercase tracking-wider">Cart Subtotal</span>
          <span className="text-xl font-black text-amber-500 font-mono">
            ${Number(subtotal).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Call to Actions */}
      <div className="space-y-3 pt-2">
        <Link
          to="/checkout"
          className="w-full btn-primary py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          to="/shop"
          className="w-full btn-secondary py-2.5 text-xs font-semibold flex items-center justify-center gap-2"
        >
          <span>Continue Shopping</span>
        </Link>

        {onClearCart && (
          <button
            type="button"
            onClick={onClearCart}
            disabled={isClearing || totalItems === 0}
            className="w-full py-2 text-xs text-slate-500 hover:text-red-400 flex items-center justify-center gap-1.5 transition-colors disabled:opacity-30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Entire Cart</span>
          </button>
        )}
      </div>

      <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Authentic OEM & Aftermarket Compatibility Guarantee</span>
      </div>
    </div>
  );
}

export default CartSummary;
