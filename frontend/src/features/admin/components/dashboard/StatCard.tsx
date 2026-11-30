import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'default' | 'amber' | 'emerald' | 'indigo' | 'rose';
}

const variantStyles = {
  default: {
    bg: 'bg-slate-900 border-slate-800',
    iconBg: 'bg-slate-800 text-slate-300 border-slate-700',
    valueColor: 'text-white',
  },
  amber: {
    bg: 'bg-amber-500/5 border-amber-500/20',
    iconBg: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
    valueColor: 'text-amber-400',
  },
  emerald: {
    bg: 'bg-emerald-500/5 border-emerald-500/20',
    iconBg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30',
    valueColor: 'text-emerald-400',
  },
  indigo: {
    bg: 'bg-indigo-500/5 border-indigo-500/20',
    iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    valueColor: 'text-indigo-300',
  },
  rose: {
    bg: 'bg-rose-500/5 border-rose-500/20',
    iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    valueColor: 'text-rose-400',
  },
};

export function StatCard({ title, value, subtitle, icon: Icon, variant = 'default' }: StatCardProps) {
  const styles = variantStyles[variant];

  return (
    <div className={`p-5 rounded-xl border ${styles.bg} transition-all duration-200 hover:border-slate-700`}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
          <div className={`text-2xl font-black ${styles.valueColor} tracking-tight`}>{value}</div>
        </div>
        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${styles.iconBg}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      {subtitle && <p className="mt-3 text-xs text-slate-400">{subtitle}</p>}
    </div>
  );
}

export default StatCard;
