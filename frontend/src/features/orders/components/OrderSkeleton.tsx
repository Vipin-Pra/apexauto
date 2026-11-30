import React from 'react';

export function OrderSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3].map((key) => (
        <div key={key} className="card-automotive p-5 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="space-y-1">
              <div className="h-3 w-24 bg-slate-800 rounded" />
              <div className="h-4 w-44 bg-slate-800 rounded" />
            </div>
            <div className="h-6 w-28 bg-slate-800 rounded-full" />
          </div>
          <div className="flex justify-between items-center">
            <div className="h-4 w-60 bg-slate-800 rounded" />
            <div className="h-8 w-24 bg-slate-800 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrderSkeleton;
