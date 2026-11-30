import React, { useState } from 'react';
import { Trash2, Loader2, GitFork, AlertCircle } from 'lucide-react';
import { AdminFitment } from '../../types/adminFitment';

interface FitmentTableProps {
  fitments: AdminFitment[];
  isLoading: boolean;
  onRemove: (vehicleId: number) => Promise<unknown>;
  isRemoving: boolean;
}

export function FitmentTable({
  fitments,
  isLoading,
  onRemove,
  isRemoving,
}: FitmentTableProps) {
  const [removingVehicleId, setRemovingVehicleId] = useState<number | null>(null);

  const handleConfirmRemove = async () => {
    if (removingVehicleId === null) return;
    try {
      await onRemove(removingVehicleId);
      setRemovingVehicleId(null);
    } catch {
      // Handled by query mutation
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center space-y-3">
        <Loader2 className="w-6 h-6 text-amber-500 animate-spin" />
        <span className="text-xs text-slate-400">Loading mapped vehicle compatibilities...</span>
      </div>
    );
  }

  if (fitments.length === 0) {
    return (
      <div className="py-12 text-center space-y-2 border border-dashed border-slate-800 rounded-xl">
        <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center mx-auto text-slate-500">
          <GitFork className="w-5 h-5" />
        </div>
        <div className="text-sm font-bold text-white">No vehicle fitments assigned</div>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          This product currently has no vehicle compatibility mappings. Use the form above to link compatible
          vehicles.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto card-automotive">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Vehicle Summary</th>
              <th className="py-3 px-3">Vehicle ID</th>
              <th className="py-3 px-3">Product SKU</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {fitments.map((fitment) => (
              <tr key={fitment.id} className="hover:bg-slate-900/40 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{fitment.vehicleSummary}</span>
                  </div>
                </td>
                <td className="py-3 px-3 font-mono text-slate-400">#{fitment.vehicleId}</td>
                <td className="py-3 px-3 font-mono text-amber-400 font-semibold">{fitment.productSku}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => setRemovingVehicleId(fitment.vehicleId)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Remove vehicle compatibility"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Remove Confirmation Dialog */}
      {removingVehicleId !== null && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card-automotive max-w-md w-full p-6 space-y-4 border-red-500/30">
            <div className="flex items-center gap-3 text-red-400">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Remove Fitment Mapping</h2>
                <p className="text-xs text-slate-400">Vehicle ID #{removingVehicleId}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to detach this vehicle compatibility mapping? The storefront will no longer
              mark this product as compatible for this vehicle model.
            </p>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setRemovingVehicleId(null)}
                disabled={isRemoving}
                className="btn-secondary py-2 px-4 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmRemove}
                disabled={isRemoving}
                className="btn-danger py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5"
              >
                {isRemoving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Confirm Removal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FitmentTable;
