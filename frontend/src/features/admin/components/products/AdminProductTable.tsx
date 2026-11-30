import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Boxes,
  Loader2,
  AlertCircle,
  X,
} from 'lucide-react';
import { AdminProduct } from '../../types/adminProduct';
import ProductStatusBadge from './ProductStatusBadge';
import { formatCurrency } from '@/utils/formatters';

interface AdminProductTableProps {
  products: AdminProduct[];
  isLoading: boolean;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onDeactivate: (id: number) => Promise<unknown>;
  isDeleting: boolean;
}

export function AdminProductTable({
  products,
  isLoading,
  pageNumber,
  totalPages,
  totalElements,
  onPageChange,
  onDeactivate,
  isDeleting,
}: AdminProductTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [deactivatingId, setDeactivatingId] = useState<number | null>(null);

  // Client-side filtering across current loaded page or server-rendered items
  const filteredProducts = products.filter((item) => {
    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.oemPartNumber && item.oemPartNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.brand && item.brand.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'ACTIVE' && item.active) ||
      (statusFilter === 'INACTIVE' && !item.active);

    return matchesSearch && matchesStatus;
  });

  const handleConfirmDeactivate = async () => {
    if (deactivatingId === null) return;
    try {
      await onDeactivate(deactivatingId);
      setDeactivatingId(null);
    } catch {
      // Handled by hook notification
    }
  };

  return (
    <div className="space-y-4">
      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-3 max-w-lg">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by name, SKU, OEM, or brand..."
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE')}
            className="input-automotive text-xs py-2 px-3 shrink-0"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active Only</option>
            <option value="INACTIVE">Inactive Only</option>
          </select>
        </div>

        <Link
          to="/admin/products/new"
          className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Product</span>
        </Link>
      </div>

      {/* Table Container */}
      <div className="card-automotive overflow-hidden">
        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-7 h-7 text-amber-500 animate-spin" />
            <span className="text-xs text-slate-400">Loading catalog items...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
              <Boxes className="w-6 h-6" />
            </div>
            <div className="text-sm font-bold text-white">No products found</div>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'ALL'
                ? 'No items match your active search filters.'
                : 'No automotive spare parts have been created in the catalog yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/80 text-slate-400 font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-3">SKU / OEM</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Brand</th>
                  <th className="py-3 px-3">Price</th>
                  <th className="py-3 px-3">Stock</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {p.imageUrl ? (
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="w-10 h-10 rounded-lg object-cover bg-slate-900 border border-slate-800 shrink-0"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src =
                                'https://placehold.co/80x80/0f172a/94a3b8?text=Part';
                            }}
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 shrink-0 font-mono text-[10px]">
                            N/A
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-white hover:text-amber-400 transition-colors">
                            {p.name}
                          </div>
                          <div className="text-[10px] text-slate-400">ID: #{p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-mono text-amber-400 font-semibold">{p.sku}</div>
                      <div className="font-mono text-[10px] text-slate-400">{p.oemPartNumber || 'No OEM'}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{p.category || '—'}</td>
                    <td className="py-3 px-3 text-slate-300">{p.brand || '—'}</td>
                    <td className="py-3 px-3 font-semibold text-white">{formatCurrency(p.price)}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`font-semibold ${
                          p.stockQuantity <= 0
                            ? 'text-red-400'
                            : p.stockQuantity <= 10
                            ? 'text-amber-400'
                            : 'text-slate-200'
                        }`}
                      >
                        {p.stockQuantity} units
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <ProductStatusBadge active={p.active} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/admin/products/${p.id}/edit`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                          title="Edit product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        {p.active && (
                          <button
                            onClick={() => setDeactivatingId(p.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            title="Deactivate product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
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
              Total Products: <span className="font-bold text-white">{totalElements}</span> (Page {pageNumber + 1} of{' '}
              {totalPages})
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

      {/* Confirmation Modal for Deactivation */}
      {deactivatingId !== null && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card-automotive max-w-md w-full p-6 space-y-4 border-red-500/30">
            <div className="flex items-center gap-3 text-red-400">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Deactivate Product</h2>
                <p className="text-xs text-slate-400">Product #{deactivatingId}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Deactivating will mark this product as inactive. It will be hidden from public customer storefronts
              while preserving historical order and fitment records.
            </p>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setDeactivatingId(null)}
                disabled={isDeleting}
                className="btn-secondary py-2 px-4 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeactivate}
                disabled={isDeleting}
                className="btn-danger py-2 px-4 text-xs font-bold inline-flex items-center gap-1.5"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Confirm Deactivate</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProductTable;
