import React from 'react';
import { ArrowDownUp } from 'lucide-react';

export type SortOptionValue = 'id-asc' | 'price-asc' | 'price-desc' | 'name-asc' | 'createdAt-desc';

interface ProductSortProps {
  sortBy?: string;
  sortDirection?: string;
  onChange: (sortBy: 'id' | 'price' | 'name' | 'createdAt', sortDirection: 'asc' | 'desc') => void;
}

export function ProductSort({
  sortBy = 'id',
  sortDirection = 'asc',
  onChange,
}: ProductSortProps) {
  const currentValue: SortOptionValue = `${sortBy}-${sortDirection}` as SortOptionValue;

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as SortOptionValue;
    switch (val) {
      case 'price-asc':
        onChange('price', 'asc');
        break;
      case 'price-desc':
        onChange('price', 'desc');
        break;
      case 'name-asc':
        onChange('name', 'asc');
        break;
      case 'createdAt-desc':
        onChange('createdAt', 'desc');
        break;
      default:
        onChange('id', 'asc');
        break;
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold uppercase tracking-wider shrink-0">
        <ArrowDownUp className="w-3.5 h-3.5 text-amber-500" />
        <span className="hidden sm:inline">Sort:</span>
      </div>

      <select
        value={currentValue}
        onChange={handleSelectChange}
        className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-medium text-slate-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
      >
        <option value="id-asc">Featured / Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="createdAt-desc">Newest First</option>
      </select>
    </div>
  );
}

export default ProductSort;
