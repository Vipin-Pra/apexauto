import React from 'react';
import { Car, CheckCircle2, RotateCcw, X } from 'lucide-react';
import useVehicleStore from '@/store/vehicleStore';
import { Vehicle } from '../types';

interface SelectedVehicleBannerProps {
  vehicle?: Vehicle | null;
  onChangeVehicle?: () => void;
  onClearVehicle?: () => void;
  compact?: boolean;
}

export function SelectedVehicleBanner({
  vehicle: propVehicle,
  onChangeVehicle,
  onClearVehicle,
  compact = false,
}: SelectedVehicleBannerProps) {
  const { selectedVehicle: storeVehicle, clearVehicle } = useVehicleStore();
  const vehicle = propVehicle ?? storeVehicle;

  if (!vehicle) return null;

  const handleClear = () => {
    if (onClearVehicle) {
      onClearVehicle();
    } else {
      clearVehicle();
    }
  };

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="text-emerald-300 font-semibold truncate max-w-[200px]">
          {vehicle.year} {vehicle.make} {vehicle.model}
          {vehicle.submodel ? ` ${vehicle.submodel}` : ''}
          {vehicle.engine ? ` (${vehicle.engine})` : ''}
        </span>
        <button
          onClick={handleClear}
          className="text-slate-400 hover:text-white p-0.5 rounded transition-colors"
          title="Clear vehicle"
          aria-label="Clear vehicle"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 shadow-lg">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wider uppercase text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Guaranteed Fitment Active
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                ID: #{vehicle.id}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
              {vehicle.year} {vehicle.make} {vehicle.model}{' '}
              <span className="text-emerald-300">
                {vehicle.submodel || ''} {vehicle.engine ? `(${vehicle.engine})` : ''}
              </span>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          {onChangeVehicle && (
            <button
              onClick={onChangeVehicle}
              className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Change Vehicle</span>
            </button>
          )}
          <button
            onClick={handleClear}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800/80 transition-colors"
            title="Clear vehicle selection"
            aria-label="Clear vehicle selection"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default SelectedVehicleBanner;
