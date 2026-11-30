import React from 'react';
import { ShoppingBag, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { Cart } from '@/features/cart/types/cart';
import CheckoutItem from './CheckoutItem';

interface OrderSummaryProps {
  cart: Cart;
  isSubmitting?: boolean;
}

export function OrderSummary({ cart, isSubmitting = false }: OrderSummaryProps) {
  return (
    <div className="card-automotive p-6 space-y-6 sticky top-28">
      <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-amber-500" />
          <span>Order Summary</span>
        </h3>
        <span className="text-xs text-slate-400 font-semibold font-mono">
          {cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Cart Items List */}
      <div className="max-h-64 overflow-y-auto pr-1">
        {cart.items.map((item) => (
          <CheckoutItem key={item.id} item={item} />
        ))}
      </div>

      {/* Totals Breakdown */}
      <div className="pt-3 border-t border-slate-800 space-y-2.5 text-xs">
        <div className="flex justify-between text-slate-300">
          <span>Items Subtotal</span>
          <span className="font-mono font-bold">${Number(cart.subtotal).toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Standard Freight Delivery</span>
          <span className="text-emerald-400 font-semibold">FREE (Over $50)</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Estimated Sales Tax</span>
          <span className="text-slate-500 font-mono">$0.00</span>
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
          <span className="text-sm font-bold text-white uppercase tracking-wider">
            Total Payable
          </span>
          <span className="text-xl font-black text-amber-500 font-mono">
            ${Number(cart.subtotal).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Submit Trigger */}
      <button
        type="submit"
        form="checkout-form"
        disabled={isSubmitting || cart.totalItems === 0}
        className="w-full btn-primary py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Reserving & Connecting Stripe...</span>
          </>
        ) : (
          <>
            <span>Place Order with Stripe</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      <div className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>Inventory reserved in MySQL prior to payment</span>
      </div>
    </div>
  );
}

export default OrderSummary;
