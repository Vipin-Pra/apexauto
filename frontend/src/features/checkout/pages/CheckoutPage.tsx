import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import useCart from '@/features/cart/hooks/useCart';
import CheckoutSteps from '../components/CheckoutSteps';
import CheckoutForm from '../components/CheckoutForm';
import CheckoutSkeleton from '../components/CheckoutSkeleton';

export function CheckoutPage() {
  const { cart, isLoadingCart, totalItems } = useCart();

  if (isLoadingCart) {
    return <CheckoutSkeleton />;
  }

  if (!cart || totalItems === 0) {
    return (
      <div className="card-automotive text-center py-16 px-4 space-y-4 max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white">Your Cart is Empty</h2>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          You cannot proceed to checkout with an empty cart. Please select parts for your vehicle before checking out.
        </p>
        <div className="pt-2">
          <Link
            to="/shop"
            className="btn-primary py-2.5 px-6 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <span>Explore Parts Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <CheckoutSteps currentStep={2} />
      <CheckoutForm cart={cart} />
    </div>
  );
}

export default CheckoutPage;
