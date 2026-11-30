import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ShieldCheck } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
              <Wrench className="w-5 h-5" />
            </div>
            <span className="text-xl font-black uppercase tracking-wider text-white">
              Apex<span className="text-amber-500">Auto</span>
            </span>
          </Link>
          <h2 className="text-2xl font-black text-white tracking-tight">{title}</h2>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>

        {/* Card Form */}
        <div className="card-automotive p-6 sm:p-8 space-y-6">
          {children}

          <div className="pt-4 border-t border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500/80" />
            <span>256-bit Encrypted Automotive Commerce Session</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
