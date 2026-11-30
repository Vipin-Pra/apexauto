import React from 'react';
import { ShoppingCart } from 'lucide-react';
import useCart from '@/features/cart/hooks/useCart';
import useCartStore from '@/features/cart/store/cartStore';
import { useAuthStore } from '@/features/authentication/store/authStore';

interface CartIconProps {
  itemCount?: number;
  className?: string;
}

export function CartIcon({ className = '' }: CartIconProps) {
  const { totalItems } = useCart();
  const { openDrawer } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const count = isAuthenticated ? totalItems : 0;

  return (
    <button
      type="button"
      onClick={openDrawer}
      className={`relative p-2 text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-colors ${className}`}
      title="View Shopping Cart"
      aria-label={`Shopping Cart with ${count} items`}
    >
      <ShoppingCart className="w-5 h-5" />
      {count > 0 && (
        <span
          data-testid="navbar-cart-badge"
          className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center animate-pulse"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}

export default CartIcon;
