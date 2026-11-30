import React from 'react';
import { ShoppingCart } from 'lucide-react';
import useCart from '../hooks/useCart';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import CartEmptyState from '../components/CartEmptyState';
import CartSkeleton from '../components/CartSkeleton';

export function CartPage() {
  const {
    items,
    subtotal,
    totalItems,
    isLoadingCart,
    updateQuantity,
    removeItem,
    clearCart,
    isClearingCart,
  } = useCart();

  if (isLoadingCart) {
    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-amber-500" />
            <span>Shopping Cart</span>
          </h1>
        </div>
        <CartSkeleton />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6 max-w-6xl mx-auto">
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-amber-500" />
            <span>Shopping Cart</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Review reserved automotive parts and proceed to secure checkout.
          </p>
        </div>
        <CartEmptyState />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-amber-500" />
            <span>Shopping Cart</span>
            <span className="text-sm font-semibold text-slate-400 ml-2">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Parts are reserved in your persistent garage cart across devices and sessions.
          </p>
        </div>
      </div>

      {/* Main Grid: Items + Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Item Rows */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={(itemId, quantity) => updateQuantity({ itemId, quantity })}
              onRemove={(itemId) => removeItem(itemId)}
            />
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28">
            <CartSummary
              subtotal={subtotal}
              totalItems={totalItems}
              onClearCart={() => clearCart()}
              isClearing={isClearingCart}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
