import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/products/ProductForm';
import useAdminProducts from '../hooks/useAdminProducts';
import { AdminProductFormValues } from '../schemas/adminSchemas';
import { AlertCircle } from 'lucide-react';

export function AdminCreateProductPage() {
  const navigate = useNavigate();
  const { createProduct, isCreating } = useAdminProducts();
  const [backendError, setBackendError] = useState<string | null>(null);

  const handleFormSubmit = async (values: AdminProductFormValues) => {
    setBackendError(null);
    try {
      await createProduct({
        sku: values.sku,
        name: values.name,
        description: values.description || undefined,
        price: values.price,
        stockQuantity: values.stockQuantity,
        oemPartNumber: values.oemPartNumber || undefined,
        category: values.category || undefined,
        brand: values.brand || undefined,
        imageUrl: values.imageUrl || undefined,
        active: values.active,
      });
      navigate('/admin/products');
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to create product. Please verify SKU uniqueness and required fields.';
      setBackendError(message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">Add New Spare Part</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Register a new automotive component into the master product catalog.
        </p>
      </div>

      {backendError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{backendError}</span>
        </div>
      )}

      <ProductForm
        onSubmit={handleFormSubmit}
        isSubmitting={isCreating}
        isEditMode={false}
      />
    </div>
  );
}

export default AdminCreateProductPage;
