import React from 'react';

export function ProductSkeleton() {
  return (
    <div className="card-automotive animate-pulse flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        {/* Image skeleton */}
        <div className="w-full h-44 rounded-lg bg-slate-800" />
        
        {/* Compatibility badge skeleton */}
        <div className="w-3/4 h-5 rounded bg-slate-800" />
        
        {/* Title skeleton */}
        <div className="space-y-1.5">
          <div className="w-full h-4 rounded bg-slate-800" />
          <div className="w-2/3 h-4 rounded bg-slate-800" />
        </div>

        {/* Brand / SKU skeleton */}
        <div className="flex gap-2 pt-1">
          <div className="w-16 h-4 rounded bg-slate-800" />
          <div className="w-20 h-4 rounded bg-slate-800" />
        </div>
      </div>

      {/* Price & Button skeleton */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <div className="w-20 h-6 rounded bg-slate-800" />
        <div className="w-24 h-8 rounded-lg bg-slate-800" />
      </div>
    </div>
  );
}

export default ProductSkeleton;
