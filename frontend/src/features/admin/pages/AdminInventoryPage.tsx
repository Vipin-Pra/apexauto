import { useState } from 'react';
import useInventory from '../hooks/useInventory';
import InventoryTable from '../components/inventory/InventoryTable';

export function AdminInventoryPage() {
  const [currentPage, setCurrentPage] = useState(0);

  const {
    items,
    isLoading,
    pageNumber,
    totalPages,
    totalElements,
    updateStock,
    isUpdatingStock,
  } = useInventory({
    page: currentPage,
    size: 10,
    sortBy: 'stockQuantity',
    sortDirection: 'asc',
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">Inventory Management</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Monitor warehouse on-hand quantities, identify low-stock risks, and execute stock adjustments.
        </p>
      </div>

      <InventoryTable
        items={items}
        isLoading={isLoading}
        pageNumber={pageNumber}
        totalPages={totalPages}
        totalElements={totalElements}
        onPageChange={setCurrentPage}
        onUpdateStock={(id, quantity) => updateStock({ id, quantity })}
        isUpdatingStock={isUpdatingStock}
      />
    </div>
  );
}

export default AdminInventoryPage;
