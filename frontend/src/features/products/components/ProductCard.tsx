import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ArrowRight, ShieldCheck, Tag, ShoppingCart, Loader2 } from 'lucide-react';
import { ProductSummary } from '../types/product';
import ProductCompatibilityBadge from './ProductCompatibilityBadge';
import useCart from '@/features/cart/hooks/useCart';

interface ProductCardProps {
  product: ProductSummary;
  isPreFiltered?: boolean;
}

export function ProductCard({ product, isPreFiltered = false }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [isAddingThis, setIsAddingThis] = useState(false);
  const { addItem } = useCart();

  const isOutOfStock = product.stockQuantity <= 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock || isAddingThis) return;
    setIsAddingThis(true);
    try {
      await addItem({ productId: product.id, quantity: 1 });
    } finally {
      setIsAddingThis(false);
    }
  };

  return (
    <div className="card-automotive flex flex-col justify-between group hover:border-amber-500/50 transition-all duration-200">
      <div className="space-y-3">
        {/* Product Image Container */}
        <Link
          to={`/products/${product.id}`}
          className="block relative w-full h-44 rounded-lg bg-slate-950 border border-slate-800/80 overflow-hidden flex items-center justify-center p-3"
        >
          {product.imageUrl && !imgError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-600 gap-1.5">
              <Wrench className="w-10 h-10 stroke-[1.5]" />
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">ApexAuto Parts</span>
            </div>
          )}

          {/* Category Pill on Image */}
          {product.category && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-900/80 border border-slate-800 text-slate-300 backdrop-blur-sm">
              {product.category}
            </span>
          )}

          {/* Stock Status Pill on Image */}
          <span
            className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold ${
              isOutOfStock
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : `In Stock (${product.stockQuantity})`}
          </span>
        </Link>

        {/* Fitment Compatibility Badge */}
        <div>
          <ProductCompatibilityBadge
            productId={product.id}
            isPreFiltered={isPreFiltered}
          />
        </div>

        {/* Brand & Part Details */}
        <div className="space-y-1">
          {product.brand && (
            <div className="text-[11px] font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>{product.brand}</span>
            </div>
          )}

          <Link
            to={`/products/${product.id}`}
            className="block text-sm font-bold text-white hover:text-amber-400 transition-colors line-clamp-2 leading-snug"
            title={product.name}
          >
            {product.name}
          </Link>
        </div>

        {/* SKU & OEM Identifiers */}
        <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
          <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
            SKU: {product.sku}
          </span>
          {product.oemPartNumber && (
            <span className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-slate-300">
              OEM: {product.oemPartNumber}
            </span>
          )}
        </div>
      </div>

      {/* Pricing & Call To Action */}
      <div className="mt-4 pt-3.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <div>
          <div className="text-[10px] uppercase font-bold text-slate-400">Price</div>
          <div className="text-lg font-black text-white">
            ${Number(product.price).toFixed(2)}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAddingThis}
            className="btn-primary text-xs py-1.5 px-2.5 flex items-center gap-1 disabled:opacity-40"
            title={isOutOfStock ? 'Out of stock' : 'Add to cart'}
            aria-label="Add to cart"
          >
            {isAddingThis ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ShoppingCart className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">Add</span>
          </button>

          <Link
            to={`/products/${product.id}`}
            className="btn-secondary text-xs py-1.5 px-2.5 flex items-center gap-1 group-hover:border-amber-500/50 group-hover:text-amber-400 transition-colors"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
