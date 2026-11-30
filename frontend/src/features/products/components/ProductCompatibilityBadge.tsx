import React from 'react';
import { CheckCircle2, XCircle, HelpCircle, Loader2 } from 'lucide-react';
import useVehicleStore from '@/store/vehicleStore';
import { useCompatibilityCheck } from '../hooks/useProducts';

interface ProductCompatibilityBadgeProps {
  productId: number;
  isPreFiltered?: boolean;
  className?: string;
}

export function ProductCompatibilityBadge({
  productId,
  isPreFiltered = false,
  className = '',
}: ProductCompatibilityBadgeProps) {
  const { selectedVehicle } = useVehicleStore();

  const { data: checkResult, isLoading } = useCompatibilityCheck(
    isPreFiltered ? undefined : productId,
    isPreFiltered ? undefined : selectedVehicle?.id
  );

  if (!selectedVehicle) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 text-slate-400 border border-slate-700/60 ${className}`}
      >
        <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span>Select vehicle to verify fit</span>
      </div>
    );
  }

  // If the listing is already filtered by vehicleId, backend guarantees compatibility
  if (isPreFiltered) {
    return (
      <div
        className={`badge-fitment-fits text-[11px] font-semibold flex items-center gap-1.5 ${className}`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="truncate max-w-[200px]">
          Fits your {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
        </span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-800 text-slate-400 border border-slate-700/60 ${className}`}
      >
        <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500 shrink-0" />
        <span>Checking fitment...</span>
      </div>
    );
  }

  if (checkResult?.compatible) {
    return (
      <div
        className={`badge-fitment-fits text-[11px] font-semibold flex items-center gap-1.5 ${className}`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="truncate max-w-[200px]">
          Fits your {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`badge-fitment-does-not-fit text-[11px] font-semibold flex items-center gap-1.5 ${className}`}
    >
      <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
      <span className="truncate max-w-[200px]">
        Does not fit your {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
      </span>
    </div>
  );
}

export default ProductCompatibilityBadge;
