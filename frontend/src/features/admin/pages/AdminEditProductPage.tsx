import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/products/ProductForm';
import { useAdminProductDetails, useAdminProducts } from '../hooks/useAdminProducts';
import { AdminProductFormValues } from '../schemas/adminSchemas';
import { AlertCircle, Loader2 } from 'lucide-react';

export function AdminEditProductPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const navigate = useNavigate();

  const { product, isLoading, isError } = useAdminProductDetails(productId);
  const { updateProduct, isUpdating } = useAdminProducts();
  const [backendError, setBackendError] = useState<string | null>(null);

  const handleFormSubmit = async (values: AdminProductFormValues) => {
    setBackendError(null);
    try {
      await updateProduct({
        id: productId,
        data: {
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
        },
      });
      navigate('/admin/products');
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to update product. Please verify fields.';
      setBackendError(message);
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs text-slate-400">Loading product information...</span>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="card-automotive p-8 text-center space-y-4 max-w-md mx-auto">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-white">Product Not Found</h2>
        <p className="text-xs text-slate-400">Could not retrieve details for product ID #{productId}.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-black text-white tracking-tight">Edit Spare Part</h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Update specifications, price, inventory count, or status for #{product.sku}.
        </p>
      </div>

      {backendError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{backendError}</span>
        </div>
      )}

      <ProductForm
        initialValues={product}
        onSubmit={handleFormSubmit}
        isSubmitting={isUpdating}
        isEditMode={true}
      />
    </div>
  );
}

export default AdminEditProductPage;
