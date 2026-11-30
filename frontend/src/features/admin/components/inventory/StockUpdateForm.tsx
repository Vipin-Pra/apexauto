import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Boxes, X } from 'lucide-react';
import { updateStockSchema, UpdateStockFormValues } from '../../schemas/adminSchemas';
import { AdminProduct } from '../../types/adminProduct';

interface StockUpdateFormProps {
  product: AdminProduct;
  onClose: () => void;
  onSubmit: (quantity: number) => Promise<unknown>;
  isUpdating: boolean;
}

export function StockUpdateForm({
  product,
  onClose,
  onSubmit,
  isUpdating,
}: StockUpdateFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateStockFormValues>({
    resolver: zodResolver(updateStockSchema),
    defaultValues: {
      stockQuantity: product.stockQuantity,
    },
  });

  const handleFormSubmit = async (data: UpdateStockFormValues) => {
    await onSubmit(data.stockQuantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card-automotive max-w-md w-full p-6 space-y-5 border-slate-700">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Adjust Stock Level</h2>
              <p className="text-[11px] text-slate-400 font-mono">{product.sku}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
          <div className="text-xs font-semibold text-white">{product.name}</div>
          <div className="text-[11px] text-slate-400">Current On-Hand: <span className="font-bold text-amber-400">{product.stockQuantity} units</span></div>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              New Inventory Quantity <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              min="0"
              step="1"
              {...register('stockQuantity')}
              className={`input-automotive w-full text-xs py-2 ${errors.stockQuantity ? 'border-red-500' : ''}`}
            />
            {errors.stockQuantity && (
              <p className="text-[11px] text-red-400 mt-1">{errors.stockQuantity.message}</p>
            )}
            <p className="text-[10px] text-slate-500 mt-1.5">
              Setting stock to 0 automatically marks this product Out of Stock on the storefront.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isUpdating}
              className="btn-secondary py-2 px-4 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="btn-primary py-2 px-5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              {isUpdating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Adjustment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StockUpdateForm;
