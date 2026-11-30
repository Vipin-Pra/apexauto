import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Search } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center py-12 space-y-4">
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
        <AlertTriangle className="w-12 h-12" />
      </div>
      <h1 className="text-3xl font-black text-white">404 — Page Not Found</h1>
      <p className="text-slate-400 max-w-md text-sm">
        The automotive part or page you are looking for does not exist or may have been relocated.
      </p>
      <div className="flex gap-3 pt-2">
        <Link to="/" className="btn-primary flex items-center gap-2">
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link to="/shop" className="btn-secondary flex items-center gap-2">
          <Search className="w-4 h-4" />
          <span>Browse Catalog</span>
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
