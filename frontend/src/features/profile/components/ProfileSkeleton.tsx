import React from 'react';

export function ProfileSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
      <div className="card-automotive p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-slate-800" />
          <div className="space-y-2 flex-1">
            <div className="h-6 w-48 bg-slate-800 rounded" />
            <div className="h-4 w-36 bg-slate-800/60 rounded" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          <div className="h-14 bg-slate-800 rounded-lg" />
          <div className="h-14 bg-slate-800 rounded-lg" />
        </div>
      </div>
      <div className="card-automotive p-6 space-y-4">
        <div className="h-6 w-36 bg-slate-800 rounded" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 bg-slate-800 rounded" />
          <div className="h-10 bg-slate-800 rounded" />
        </div>
      </div>
    </div>
  );
}

export default ProfileSkeleton;
