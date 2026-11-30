import { useState } from 'react';
import useAdminProducts from '../hooks/useAdminProducts';
import AdminProductTable from '../components/products/AdminProductTable';

export function AdminProductsPage() {
  const [currentPage, setCurrentPage] = useState(0);

  const {
    products,
    isLoading,
    pageNumber,
    totalPages,
    totalElements,
    deleteProduct,
    isDeleting,
  } = useAdminProducts({
    page: currentPage,
    size: 10,
    sortBy: 'id',
    sortDirection: 'desc',
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">Spare Parts Catalog</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Manage product specifications, pricing, stock levels, and storefront visibility.
        </p>
      </div>

      <AdminProductTable
        products={products}
        isLoading={isLoading}
        pageNumber={pageNumber}
        totalPages={totalPages}
        totalElements={totalElements}
        onPageChange={setCurrentPage}
        onDeactivate={deleteProduct}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default AdminProductsPage;
