import React from 'react';
import { ShoppingCart } from 'lucide-react';
import useCart from '../hooks/useCart';
import { useAuthStore } from '@/features/authentication/store/authStore';

interface CartBadgeProps {
  onClick?: () => void;
  className?: string;
}

export function CartBadge({ onClick, className = '' }: CartBadgeProps) {
  const { totalItems } = useCart();
  const { isAuthenticated } = useAuthStore();

  const count = isAuthenticated ? totalItems : 0;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative p-2 text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition-colors ${className}`}
      title="Open Shopping Cart"
      aria-label={`Shopping Cart with ${count} items`}
    >
      <ShoppingCart className="w-5 h-5" />
      {count > 0 && (
        <span
          data-testid="cart-badge-count"
          className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center shadow-lg shadow-amber-500/20"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}

export default CartBadge;
