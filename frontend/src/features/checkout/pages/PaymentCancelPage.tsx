import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ShoppingCart, ArrowLeft } from 'lucide-react';

export function PaymentCancelPage() {
  return (
    <div className="card-automotive max-w-xl mx-auto my-12 p-8 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
        <XCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-black text-white">Checkout Cancelled</h1>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          You exited the Stripe Hosted Checkout session. No charges were made to your payment method, and your selected automotive parts remain in your cart.
        </p>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 max-w-md mx-auto">
        Need assistance with your vehicle part compatibility or payment method? Contact our automotive technical support at +1 (800) 555-AUTO.
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/cart"
          className="btn-primary py-2.5 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Return to Cart</span>
        </Link>
        <Link
          to="/shop"
          className="btn-secondary py-2.5 px-6 text-xs font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}

export default PaymentCancelPage;
