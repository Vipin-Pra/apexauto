import React from 'react';

export function CheckoutSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-pulse">
      <div className="h-16 w-full bg-slate-900 rounded-xl" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card-automotive p-6 space-y-4">
            <div className="h-6 w-48 bg-slate-800 rounded" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-10 bg-slate-800 rounded" />
              <div className="h-10 bg-slate-800 rounded" />
            </div>
            <div className="h-10 bg-slate-800 rounded" />
            <div className="grid grid-cols-3 gap-4">
              <div className="h-10 bg-slate-800 rounded" />
              <div className="h-10 bg-slate-800 rounded" />
              <div className="h-10 bg-slate-800 rounded" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-automotive p-6 space-y-4">
            <div className="h-6 w-32 bg-slate-800 rounded" />
            <div className="space-y-2">
              <div className="h-12 bg-slate-800 rounded" />
              <div className="h-12 bg-slate-800 rounded" />
            </div>
            <div className="h-10 bg-slate-800 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSkeleton;
