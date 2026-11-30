import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

interface LowStockBadgeProps {
  stockQuantity: number;
}

export function LowStockBadge({ stockQuantity }: LowStockBadgeProps) {
  if (stockQuantity <= 0) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-500/10 text-red-400 border border-red-500/20">
        <XCircle className="w-3 h-3" />
        <span>Out of Stock (0)</span>
      </span>
    );
  }

  if (stockQuantity <= 10) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
        <AlertTriangle className="w-3 h-3" />
        <span>Low Stock ({stockQuantity})</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
      <CheckCircle2 className="w-3 h-3" />
      <span>Adequate ({stockQuantity})</span>
    </span>
  );
}

export default LowStockBadge;
