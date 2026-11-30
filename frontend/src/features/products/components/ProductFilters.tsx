import React from 'react';
import { Filter, RotateCcw, Check } from 'lucide-react';

interface ProductFiltersProps {
  selectedCategory?: string;
  onCategoryChange: (category: string | undefined) => void;
  selectedBrand?: string;
  onBrandChange: (brand: string | undefined) => void;
  minPrice?: number;
  maxPrice?: number;
  onPriceChange: (min?: number, max?: number) => void;
  inStockOnly?: boolean;
  onInStockChange: (inStock: boolean) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
}

const CATEGORIES = [
  'Brakes',
  'Engine',
  'Suspension',
  'Electrical',
  'Filters',
  'Transmission',
  'Cooling',
  'Accessories',
];

const POPULAR_BRANDS = [
  'Brembo',
  'Bosch',
  'Denso',
  'Moog',
  'ACDelco',
  'Gates',
  'NGK',
  'Monroe',
];

export function ProductFilters({
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  minPrice,
  maxPrice,
  onPriceChange,
  inStockOnly = false,
  onInStockChange,
  onClearAll,
  hasActiveFilters,
}: ProductFiltersProps) {
  return (
    <div className="card-automotive space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Filter className="w-4 h-4 text-amber-500" />
          <span>Filter Products</span>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Stock Availability Toggle */}
      <div>
        <label className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-white cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-950 border-slate-700 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-900"
          />
          <span className="font-medium">In-Stock Parts Only</span>
        </label>
      </div>

      {/* Category Section */}
      <div className="space-y-2.5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Categories
        </div>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange(undefined)}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
              !selectedCategory
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span>All Categories</span>
            {!selectedCategory && <Check className="w-3.5 h-3.5" />}
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory?.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(isSelected ? undefined : cat)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Section */}
      <div className="space-y-2.5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Brands
        </div>
        <div className="space-y-1">
          <button
            onClick={() => onBrandChange(undefined)}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
              !selectedBrand
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <span>All Brands</span>
            {!selectedBrand && <Check className="w-3.5 h-3.5" />}
          </button>

          {POPULAR_BRANDS.map((brand) => {
            const isSelected = selectedBrand?.toLowerCase() === brand.toLowerCase();
            return (
              <button
                key={brand}
                onClick={() => onBrandChange(isSelected ? undefined : brand)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span>{brand}</span>
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-2.5">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Price Range ($)
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            min={0}
            value={minPrice ?? ''}
            onChange={(e) =>
              onPriceChange(
                e.target.value ? Number(e.target.value) : undefined,
                maxPrice
              )
            }
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
          <input
            type="number"
            placeholder="Max"
            min={0}
            value={maxPrice ?? ''}
            onChange={(e) =>
              onPriceChange(
                minPrice,
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>
    </div>
  );
}

export default ProductFilters;
