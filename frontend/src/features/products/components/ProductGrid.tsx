import React from 'react';
import { AlertCircle, RotateCcw, PackageSearch, Car } from 'lucide-react';
import { ProductSummary } from '../types/product';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import useVehicleStore from '@/store/vehicleStore';

interface ProductGridProps {
  products: ProductSummary[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  onResetFilters?: () => void;
  isPreFiltered?: boolean;
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onResetFilters,
  isPreFiltered = false,
}: ProductGridProps) {
  const { selectedVehicle, clearVehicle } = useVehicleStore();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card-automotive border-red-500/30 text-center py-12 px-4 space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 mx-auto flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white">Failed to Load Products</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {errorMessage || 'Unable to connect to the automotive parts catalog service.'}
          </p>
        </div>
        {onRetry && (
          <button onClick={onRetry} className="btn-secondary text-xs">
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="card-automotive text-center py-16 px-4 space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-slate-800 text-amber-500 mx-auto flex items-center justify-center">
          <PackageSearch className="w-7 h-7" />
        </div>

        <div className="space-y-2 max-w-md mx-auto">
          <h3 className="text-lg font-bold text-white">No Automotive Parts Found</h3>
          {selectedVehicle ? (
            <p className="text-xs text-slate-400 leading-relaxed">
              We could not find any active replacement parts matching your criteria that are verified to fit your{' '}
              <span className="text-emerald-400 font-semibold">
                {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
              </span>
              . Try clearing filters or viewing the general catalog.
            </p>
          ) : (
            <p className="text-xs text-slate-400 leading-relaxed">
              No parts matched your keyword or filter criteria. Try broadening your search or resetting applied filters.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {onResetFilters && (
            <button
              onClick={onResetFilters}
              className="btn-secondary text-xs flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}

          {selectedVehicle && (
            <button
              onClick={() => clearVehicle()}
              className="btn-primary text-xs flex items-center gap-1.5"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Browse All Vehicles</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isPreFiltered={isPreFiltered}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
