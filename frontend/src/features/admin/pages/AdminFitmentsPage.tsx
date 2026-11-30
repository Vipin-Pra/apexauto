import { useState } from 'react';
import useAdminProducts from '../hooks/useAdminProducts';
import useAdminFitments from '../hooks/useAdminFitments';
import FitmentForm from '../components/fitments/FitmentForm';
import FitmentTable from '../components/fitments/FitmentTable';

export function AdminFitmentsPage() {
  const [selectedProductId, setSelectedProductId] = useState<number | ''>('');
  const { products, isLoading: isProductsLoading } = useAdminProducts({ size: 100 });
  const {
    fitments,
    isLoading: isFitmentsLoading,
    assignFitment,
    isAssigning,
    removeFitment,
    isRemoving,
  } = useAdminFitments(selectedProductId ? Number(selectedProductId) : undefined);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">YMM Vehicle Fitment Management</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Map automotive spare parts to verified vehicle variants using authoritative database IDs.
        </p>
      </div>

      {/* Fitment Creation Form with Cascading Selector */}
      <FitmentForm
        products={products}
        selectedProductId={selectedProductId}
        onSelectProduct={setSelectedProductId}
        onAssignFitment={(productId, vehicleId) => assignFitment({ productId, vehicleId })}
        isAssigning={isAssigning}
      />

      {/* Fitments for Selected Product */}
      {selectedProductId && (
        <div className="space-y-3">
          <div className="text-sm font-bold text-white">
            Active Vehicle Fitments for Selected Product
          </div>
          <FitmentTable
            fitments={fitments}
            isLoading={isFitmentsLoading || isProductsLoading}
            onRemove={(vehicleId) =>
              removeFitment({ productId: Number(selectedProductId), vehicleId })
            }
            isRemoving={isRemoving}
          />
        </div>
      )}
    </div>
  );
}

export default AdminFitmentsPage;
