import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface OrderPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  isFirst: boolean;
  isLast: boolean;
}

export function OrderPagination({
  currentPage,
  totalPages,
  onPageChange,
  isFirst,
  isLast,
}: OrderPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
      <div className="text-slate-400">
        Page <span className="font-bold text-white">{currentPage + 1}</span> of{' '}
        <span className="font-bold text-white">{totalPages}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isFirst}
          className="btn-secondary py-1.5 px-3 flex items-center gap-1 disabled:opacity-30"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isLast}
          className="btn-secondary py-1.5 px-3 flex items-center gap-1 disabled:opacity-30"
          aria-label="Next page"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default OrderPagination;
