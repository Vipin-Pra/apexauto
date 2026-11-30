import React from 'react';

export function CartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        {[1, 2, 3].map((key) => (
          <div
            key={key}
            className="card-automotive p-4 flex items-center justify-between gap-4 animate-pulse"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-16 h-16 rounded-lg bg-slate-800 shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-48 bg-slate-800 rounded" />
                <div className="h-3 w-28 bg-slate-800/60 rounded" />
                <div className="h-3 w-16 bg-slate-800/40 rounded" />
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="h-8 w-24 bg-slate-800 rounded" />
              <div className="h-5 w-16 bg-slate-800 rounded" />
            </div>
          </div>
        ))}
      </div>

      <div className="card-automotive p-6 space-y-6 animate-pulse">
        <div className="h-5 w-32 bg-slate-800 rounded" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-slate-800 rounded" />
          <div className="h-4 w-full bg-slate-800 rounded" />
          <div className="h-4 w-full bg-slate-800 rounded" />
        </div>
        <div className="h-10 w-full bg-slate-800 rounded" />
      </div>
    </div>
  );
}

export default CartSkeleton;
