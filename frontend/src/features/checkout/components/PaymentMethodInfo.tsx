import React from 'react';
import { ShieldCheck, Lock, CreditCard } from 'lucide-react';

export function PaymentMethodInfo() {
  return (
    <div className="card-automotive p-5 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
          <CreditCard className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">Payment Method</h3>
          <p className="text-xs text-slate-400">Stripe Hosted Checkout</p>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Upon placing your order, you will be redirected to Stripe’s secure payment gateway to complete your transaction with Visa, Mastercard, American Express, Apple Pay, or Google Pay.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>256-Bit TLS End-to-End Encryption</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>PCI-DSS Level 1 Certified Processor</span>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethodInfo;
