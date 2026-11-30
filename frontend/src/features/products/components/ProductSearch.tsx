import React, { useState, useEffect } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function ProductSearch({
  value,
  onChange,
  isLoading = false,
  placeholder = 'Search by product name, brand, SKU, or OEM part number...',
}: ProductSearchProps) {
  const [localValue, setLocalValue] = useState(value);

  // Sync internal state if prop changes from outside (e.g., cleared filters)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounce changes to parent
  useEffect(() => {
    const handler = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 350);

    return () => clearTimeout(handler);
  }, [localValue, onChange, value]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
      />
      
      <div className="absolute left-3.5 top-3 text-slate-400">
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
        ) : (
          <Search className="w-4 h-4" />
        )}
      </div>

      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3.5 top-3 text-slate-400 hover:text-white p-0.5 rounded transition-colors"
          title="Clear search"
          aria-label="Clear search query"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default ProductSearch;
