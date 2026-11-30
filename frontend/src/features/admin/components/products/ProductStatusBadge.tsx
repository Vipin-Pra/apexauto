import { CheckCircle2, XCircle } from 'lucide-react';

interface ProductStatusBadgeProps {
  active: boolean;
}

export function ProductStatusBadge({ active }: ProductStatusBadgeProps) {
  if (active) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 className="w-3 h-3" />
        <span>Active</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
      <XCircle className="w-3 h-3" />
      <span>Inactive</span>
    </span>
  );
}

export default ProductStatusBadge;
