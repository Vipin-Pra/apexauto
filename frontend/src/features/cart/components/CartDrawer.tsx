import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight, Wrench } from 'lucide-react';
import useCartStore from '../store/cartStore';
import useCart from '../hooks/useCart';

export function CartDrawer() {
  const { isDrawerOpen, closeDrawer } = useCartStore();
  const { items, totalItems, subtotal, removeItem, updateQuantity } = useCart();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (isDrawerOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-950 border-l border-slate-800 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Cart Preview ({totalItems})
              </h2>
            </div>
            <button
              onClick={closeDrawer}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-300">Your cart is empty</p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Add parts from the catalog to see them here.
                </p>
                <Link
                  to="/shop"
                  onClick={closeDrawer}
                  className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-2 mt-2"
                >
                  <span>Browse Parts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-800/80">
                {items.map((item) => (
                  <div key={item.id} className="py-3 flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <Wrench className="w-5 h-5 text-slate-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{item.productName}</h4>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        ${Number(item.unitPrice).toFixed(2)} × {item.quantity}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-white font-mono">
                        ${Number(item.itemSubtotal).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[10px] text-red-400 hover:underline mt-0.5"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          {items.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-slate-800 space-y-4 bg-slate-900/50">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Subtotal
                </span>
                <span className="text-lg font-black text-amber-500 font-mono">
                  ${Number(subtotal).toFixed(2)}
                </span>
              </div>

              <div className="space-y-2">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="w-full btn-primary py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>View Full Cart</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/checkout"
                  onClick={closeDrawer}
                  className="w-full btn-secondary py-2 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
