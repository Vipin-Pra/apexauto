import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, ArrowLeft, Save } from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminProductSchema, AdminProductFormValues } from '../../schemas/adminSchemas';
import { AdminProduct } from '../../types/adminProduct';

interface ProductFormProps {
  initialValues?: AdminProduct | null;
  onSubmit: (values: AdminProductFormValues) => Promise<unknown>;
  isSubmitting: boolean;
  isEditMode?: boolean;
}

export function ProductForm({
  initialValues,
  onSubmit,
  isSubmitting,
  isEditMode = false,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminProductFormValues>({
    resolver: zodResolver(adminProductSchema),
    defaultValues: {
      sku: initialValues?.sku ?? '',
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      price: initialValues?.price ?? 0,
      stockQuantity: initialValues?.stockQuantity ?? 0,
      oemPartNumber: initialValues?.oemPartNumber ?? '',
      category: initialValues?.category ?? 'Braking System',
      brand: initialValues?.brand ?? '',
      imageUrl: initialValues?.imageUrl ?? '',
      active: initialValues?.active ?? true,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="card-automotive p-6 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-base font-bold text-white">
            {isEditMode ? 'Edit Automotive Product' : 'Create New Automotive Product'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Provide technical specifications, pricing, stock count, and catalog attributes.
          </p>
        </div>

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              SKU (Stock Keeping Unit) <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              {...register('sku')}
              placeholder="e.g. BRK-PAD-001"
              className={`input-automotive w-full text-xs py-2 uppercase font-mono ${
                errors.sku ? 'border-red-500' : ''
              }`}
            />
            {errors.sku && <p className="text-[11px] text-red-400 mt-1">{errors.sku.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Product Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              {...register('name')}
              placeholder="e.g. Ceramic Front Brake Pads Set"
              className={`input-automotive w-full text-xs py-2 ${errors.name ? 'border-red-500' : ''}`}
            />
            {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Price (USD) <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              {...register('price')}
              placeholder="0.00"
              className={`input-automotive w-full text-xs py-2 ${errors.price ? 'border-red-500' : ''}`}
            />
            {errors.price && <p className="text-[11px] text-red-400 mt-1">{errors.price.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Stock Quantity <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              step="1"
              {...register('stockQuantity')}
              placeholder="0"
              className={`input-automotive w-full text-xs py-2 ${errors.stockQuantity ? 'border-red-500' : ''}`}
            />
            {errors.stockQuantity && (
              <p className="text-[11px] text-red-400 mt-1">{errors.stockQuantity.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">OEM Part Number</label>
            <input
              type="text"
              {...register('oemPartNumber')}
              placeholder="e.g. 58101-2BA10"
              className="input-automotive w-full text-xs py-2 font-mono uppercase"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Manufacturer Brand</label>
            <input
              type="text"
              {...register('brand')}
              placeholder="e.g. Bosch, Brembo, Motorcraft"
              className="input-automotive w-full text-xs py-2"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
            <select {...register('category')} className="input-automotive w-full text-xs py-2">
              <option value="Braking System">Braking System</option>
              <option value="Engine & Drivetrain">Engine & Drivetrain</option>
              <option value="Suspension & Steering">Suspension & Steering</option>
              <option value="Electrical & Lighting">Electrical & Lighting</option>
              <option value="Cooling & Heating">Cooling & Heating</option>
              <option value="Exhaust System">Exhaust System</option>
              <option value="Transmission">Transmission</option>
              <option value="Filters & Fluids">Filters & Fluids</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Image URL</label>
            <input
              type="url"
              {...register('imageUrl')}
              placeholder="https://images.unsplash.com/..."
              className={`input-automotive w-full text-xs py-2 ${errors.imageUrl ? 'border-red-500' : ''}`}
            />
            {errors.imageUrl && <p className="text-[11px] text-red-400 mt-1">{errors.imageUrl.message}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            placeholder="Detailed technical specifications, materials, and warranty information..."
            className="input-automotive w-full text-xs py-2 leading-relaxed"
          />
        </div>

        {/* Active Toggle */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800">
          <input
            type="checkbox"
            id="active-toggle"
            {...register('active')}
            className="w-4 h-4 rounded text-amber-500 bg-slate-800 border-slate-700 focus:ring-amber-500/20"
          />
          <label htmlFor="active-toggle" className="text-xs font-medium text-slate-200 cursor-pointer">
            Publish this product as Active (Visible to customer storefronts)
          </label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Link
          to="/admin/products"
          className="btn-secondary py-2.5 px-4 text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Products</span>
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary py-2.5 px-6 text-xs font-bold inline-flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving Product...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Update Product' : 'Create Product'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
