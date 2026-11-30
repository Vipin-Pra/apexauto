import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export function CartEmptyState() {
  return (
    <div className="card-automotive text-center py-16 px-4 space-y-4 max-w-xl mx-auto my-8">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
        <ShoppingBag className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white">Your Shopping Cart is Empty</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          You haven't added any automotive parts or maintenance supplies yet. Search for compatible components or browse our catalog.
        </p>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to="/shop"
          className="btn-primary py-2.5 px-6 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
        >
          <span>Explore Parts Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/#ymm-selector-section"
          className="btn-secondary py-2.5 px-6 text-xs font-semibold"
        >
          Select Your Vehicle
        </Link>
      </div>
    </div>
  );
}

export default CartEmptyState;
