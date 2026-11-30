import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { OrderStatusType } from '../types/order';

interface OrderFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedStatus: OrderStatusType | 'ALL';
  onStatusChange: (status: OrderStatusType | 'ALL') => void;
  onReset: () => void;
}

export function OrderFilters({
  searchTerm,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  onReset,
}: OrderFiltersProps) {
  const isFiltered = Boolean(searchTerm || selectedStatus !== 'ALL');

  return (
    <div className="card-automotive p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
      {/* Search Input */}
      <div className="relative w-full sm:w-72">
        <input
          type="text"
          placeholder="Search by order # (e.g. ORD-...)"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
        />
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
      </div>

      {/* Status Filter & Reset */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as OrderStatusType | 'ALL')}
            className="bg-transparent text-white focus:outline-none text-xs font-semibold cursor-pointer"
            aria-label="Filter by order status"
          >
            <option value="ALL" className="bg-slate-900 text-white">All Statuses</option>
            <option value="PENDING" className="bg-slate-900 text-white">Order Placed (Pending)</option>
            <option value="PROCESSING" className="bg-slate-900 text-white">Processing</option>
            <option value="SHIPPED" className="bg-slate-900 text-white">Shipped</option>
            <option value="DELIVERED" className="bg-slate-900 text-white">Delivered</option>
            <option value="CANCELLED" className="bg-slate-900 text-white">Cancelled</option>
            <option value="EXPIRED" className="bg-slate-900 text-white">Expired</option>
          </select>
        </div>

        {isFiltered && (
          <button
            type="button"
            onClick={onReset}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Reset filters"
            aria-label="Reset filters"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default OrderFilters;
