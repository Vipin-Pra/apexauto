import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Boxes } from 'lucide-react';

interface LowStockAlertProps {
  lowStockCount: number;
}

export function LowStockAlert({ lowStockCount }: LowStockAlertProps) {
  if (lowStockCount <= 0) {
    return null;
  }

  return (
    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <span>Critical Inventory Notice:</span>
            <span className="text-amber-400 font-black">{lowStockCount} Products</span>
          </div>
          <p className="text-xs text-slate-300">
            Items have reached or fallen below the minimum stock threshold (≤ 10 units). Replenishment required.
          </p>
        </div>
      </div>

      <Link
        to="/admin/inventory"
        className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0"
      >
        <Boxes className="w-4 h-4" />
        <span>Manage Inventory</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}

export default LowStockAlert;
