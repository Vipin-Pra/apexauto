import { useState } from 'react';
import { GitFork, Plus, Loader2 } from 'lucide-react';
import { AdminProduct } from '../../types/adminProduct';
import VehicleVariantSelector from './VehicleVariantSelector';
import { Vehicle } from '@/types/vehicle';

interface FitmentFormProps {
  products: AdminProduct[];
  selectedProductId: number | '';
  onSelectProduct: (id: number | '') => void;
  onAssignFitment: (productId: number, vehicleId: number) => Promise<unknown>;
  isAssigning: boolean;
}

export function FitmentForm({
  products,
  selectedProductId,
  onSelectProduct,
  onAssignFitment,
  isAssigning,
}: FitmentFormProps) {
  const [resolvedVehicle, setResolvedVehicle] = useState<Vehicle | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleCreateFitment = async () => {
    if (!selectedProductId || !resolvedVehicle) return;
    setSubmitError(null);
    try {
      await onAssignFitment(Number(selectedProductId), resolvedVehicle.id);
      setResolvedVehicle(null);
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to assign fitment. Verify that this mapping is not already assigned.';
      setSubmitError(message);
    }
  };

  return (
    <div className="card-automotive p-6 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <GitFork className="w-4 h-4 text-amber-500" />
          <span>Assign Vehicle Compatibility Mapping</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Step 1: Select product. Step 2: Select exact vehicle variant. Step 3: Assign verified compatibility.
        </p>
      </div>

      {/* Step 1: Select Product */}
      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5">
          Target Spare Part Product <span className="text-red-400">*</span>
        </label>
        <select
          value={selectedProductId}
          onChange={(e) => onSelectProduct(e.target.value ? Number(e.target.value) : '')}
          className="input-automotive w-full text-xs py-2 font-medium"
        >
          <option value="">Select a product from catalog...</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (SKU: {p.sku} | OEM: {p.oemPartNumber || 'N/A'})
            </option>
          ))}
        </select>
      </div>

      {/* Step 2: Cascading Vehicle Selector */}
      {selectedProductId && (
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="text-xs font-semibold text-slate-300">
            Select Compatible Vehicle Variant (YMM Fitment Cascade)
          </div>
          <VehicleVariantSelector
            onVehicleResolved={setResolvedVehicle}
            resolvedVehicle={resolvedVehicle}
          />
        </div>
      )}

      {/* Error Banner */}
      {submitError && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400">
          {submitError}
        </div>
      )}

      {/* Step 3: Submit Button */}
      {selectedProductId && resolvedVehicle && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleCreateFitment}
            disabled={isAssigning}
            className="btn-primary py-2.5 px-6 text-xs font-bold inline-flex items-center gap-2"
          >
            {isAssigning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Assigning Fitment...</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Confirm Vehicle Compatibility</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default FitmentForm;
