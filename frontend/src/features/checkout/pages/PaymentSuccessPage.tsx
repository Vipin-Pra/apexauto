import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle, ArrowRight, ShoppingCart, RefreshCw, Wrench } from 'lucide-react';
import usePaymentStatus from '../hooks/usePaymentStatus';

export function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderIdFromUrl = searchParams.get('orderId');
  const orderId = orderIdFromUrl ? Number(orderIdFromUrl) : null;

  const {
    order,
    isLoading,
    isConfirmed,
    isPending,
    isFailed,
    refetchStatus,
  } = usePaymentStatus(orderId);

  if (isLoading) {
    return (
      <div className="card-automotive max-w-xl mx-auto my-12 p-8 text-center space-y-4 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-slate-800 mx-auto" />
        <div className="h-6 w-48 bg-slate-800 rounded mx-auto" />
        <div className="h-4 w-64 bg-slate-800 rounded mx-auto" />
      </div>
    );
  }

  // Payment Verified Success
  if (isConfirmed && order) {
    return (
      <div className="card-automotive max-w-2xl mx-auto my-12 p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white">Payment Confirmed!</h1>
          <p className="text-xs text-slate-400">
            Thank you for your order. Your replacement parts are being prepared for dispatch.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-slate-400">Order Reference</span>
            <span className="font-mono font-bold text-amber-400">{order.orderNumber}</span>
          </div>

          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-slate-400">Payment Status</span>
            <span className="font-mono font-bold text-emerald-400">PAID (Stripe Verified)</span>
          </div>

          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-slate-400">Total Paid</span>
            <span className="font-mono font-black text-white">${Number(order.totalAmount).toFixed(2)}</span>
          </div>

          <div className="space-y-1">
            <span className="text-slate-400 block">Delivery Address:</span>
            <p className="text-slate-300 font-mono text-[11px]">{order.shippingAddress}</p>
          </div>
        </div>

        {/* Ordered Items Preview */}
        {order.items && order.items.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Reserved Items</h3>
            <div className="divide-y divide-slate-800 border-t border-b border-slate-800">
              {order.items.map((item) => (
                <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-slate-500 shrink-0" />
                    <div>
                      <div className="font-semibold text-white">{item.productName}</div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        SKU: {item.sku} • Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-slate-200">
                    ${Number(item.lineTotal).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-center">
          <Link
            to="/shop"
            className="btn-primary py-2.5 px-6 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Payment Pending Webhook Confirmation
  if (isPending) {
    return (
      <div className="card-automotive max-w-xl mx-auto my-12 p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto animate-pulse">
          <Clock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-white">Confirming Payment with Stripe...</h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Your transaction has been submitted. We are awaiting asynchronous confirmation from Stripe webhooks.
          </p>
        </div>

        {order?.orderNumber && (
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono">
            <span className="text-slate-400">Order: </span>
            <span className="text-amber-400 font-bold">{order.orderNumber}</span>
          </div>
        )}

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={refetchStatus}
            className="btn-secondary py-2 px-4 text-xs font-semibold inline-flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Check Status Again</span>
          </button>
          <Link to="/shop" className="btn-primary py-2 px-4 text-xs font-semibold">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  // Payment Failed or Expired
  if (isFailed) {
    return (
      <div className="card-automotive max-w-xl mx-auto my-12 p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
          <XCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-white">Payment Unsuccessful</h1>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Your payment could not be processed or the Stripe session has expired. No funds have been captured.
          </p>
        </div>

        <div className="flex justify-center gap-3">
          <Link
            to="/cart"
            className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-2"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Return to Cart & Retry</span>
          </Link>
        </div>
      </div>
    );
  }

  // Fallback state if order could not be retrieved
  return (
    <div className="card-automotive max-w-xl mx-auto my-12 p-8 text-center space-y-4">
      <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
      <h2 className="text-lg font-bold text-white">Order Submitted</h2>
      <p className="text-xs text-slate-400">
        Your payment was processed. Please check your email for the order confirmation.
      </p>
      <Link to="/shop" className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-2">
        <span>Continue Shopping</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export default PaymentSuccessPage;
