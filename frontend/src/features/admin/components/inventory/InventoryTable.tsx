import React, { useState } from 'react';
import { Search, Loader2, Boxes, Edit3, X } from 'lucide-react';
import { AdminProduct } from '../../types/adminProduct';
import LowStockBadge from './LowStockBadge';
import StockUpdateForm from './StockUpdateForm';

interface InventoryTableProps {
  items: AdminProduct[];
  isLoading: boolean;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onUpdateStock: (id: number, quantity: number) => Promise<unknown>;
  isUpdatingStock: boolean;
}

export function InventoryTable({
  items,
  isLoading,
  pageNumber,
  totalPages,
  totalElements,
  onPageChange,
  onUpdateStock,
  isUpdatingStock,
}: InventoryTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [stockFilter, setStockFilter] = useState<'ALL' | 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK'>('ALL');
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.oemPartNumber && item.oemPartNumber.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStock =
      stockFilter === 'ALL' ||
      (stockFilter === 'OUT_OF_STOCK' && item.stockQuantity <= 0) ||
      (stockFilter === 'LOW_STOCK' && item.stockQuantity > 0 && item.stockQuantity <= 10) ||
      (stockFilter === 'IN_STOCK' && item.stockQuantity > 10);

    return matchesSearch && matchesStock;
  });

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-3 max-w-lg">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product name, SKU, or OEM..."
              className="input-automotive w-full pl-9 pr-8 text-xs py-2"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={stockFilter}
            onChange={(e) =>
              setStockFilter(e.target.value as 'ALL' | 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK')
            }
            className="input-automotive text-xs py-2 px-3 shrink-0"
          >
            <option value="ALL">All Stock Levels</option>
            <option value="LOW_STOCK">Low Stock (≤ 10)</option>
            <option value="OUT_OF_STOCK">Out of Stock (0)</option>
            <option value="IN_STOCK">Adequate (&gt; 10)</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="card-automotive overflow-hidden">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-7 h-7 text-amber-500 animate-spin" />
            <span className="text-xs text-slate-400">Loading inventory levels...</span>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
              <Boxes className="w-6 h-6" />
            </div>
            <div className="text-sm font-bold text-white">No inventory items matched</div>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No parts match your active stock filter or search criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Product Name</th>
                  <th className="py-3 px-3">SKU</th>
                  <th className="py-3 px-3">OEM Part Number</th>
                  <th className="py-3 px-3">On-Hand Quantity</th>
                  <th className="py-3 px-3">Stock Condition</th>
                  <th className="py-3 px-4 text-right">Quick Adjust</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-white">{item.name}</td>
                    <td className="py-3 px-3 font-mono font-semibold text-amber-400">{item.sku}</td>
                    <td className="py-3 px-3 font-mono text-slate-400">{item.oemPartNumber || '—'}</td>
                    <td className="py-3 px-3">
                      <span className="text-sm font-black text-white">{item.stockQuantity}</span>
                      <span className="text-[11px] text-slate-400 ml-1">units</span>
                    </td>
                    <td className="py-3 px-3">
                      <LowStockBadge stockQuantity={item.stockQuantity} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setEditingProduct(item)}
                        className="btn-secondary py-1.5 px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-amber-500" />
                        <span>Update Stock</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Server Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div>
              Total Tracked Products: <span className="font-bold text-white">{totalElements}</span> (Page{' '}
              {pageNumber + 1} of {totalPages})
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onPageChange(pageNumber - 1)}
                disabled={pageNumber === 0}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => onPageChange(pageNumber + 1)}
                disabled={pageNumber >= totalPages - 1}
                className="btn-secondary py-1.5 px-3 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stock Update Modal */}
      {editingProduct && (
        <StockUpdateForm
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSubmit={(quantity) => onUpdateStock(editingProduct.id, quantity)}
          isUpdating={isUpdatingStock}
        />
      )}
    </div>
  );
}

export default InventoryTable;
