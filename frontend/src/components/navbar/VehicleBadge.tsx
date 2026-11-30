import React from 'react';
import { Link } from 'react-router-dom';
import { Car, ChevronDown, CheckCircle2, X } from 'lucide-react';
import useVehicleStore from '@/store/vehicleStore';

interface VehicleBadgeProps {
  onOpenSelector?: () => void;
}

export function VehicleBadge({ onOpenSelector }: VehicleBadgeProps) {
  const { selectedVehicle, clearVehicle } = useVehicleStore();

  if (!selectedVehicle) {
    return (
      <button
        onClick={onOpenSelector}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-xs text-slate-300 hover:text-white transition-colors group"
      >
        <Car className="w-4 h-4 text-amber-500 shrink-0" />
        <div className="text-left">
          <div className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">My Garage</div>
          <div className="font-medium text-slate-300 group-hover:text-amber-400">Select Vehicle</div>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0 ml-1" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs">
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      <div className="text-left">
        <div className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold">Fits Your Vehicle</div>
        <div className="font-semibold text-emerald-200 truncate max-w-[160px]">
          {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
        </div>
      </div>
      <button
        onClick={() => clearVehicle()}
        className="ml-1 text-slate-400 hover:text-red-400 p-0.5 rounded transition-colors"
        title="Clear selected vehicle"
        aria-label="Clear selected vehicle"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export default VehicleBadge;
