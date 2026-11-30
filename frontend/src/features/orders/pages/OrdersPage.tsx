import React, { useState } from 'react';
import useOrders from '../hooks/useOrders';
import OrderList from '../components/OrderList';
import OrderFilters from '../components/OrderFilters';
import OrderPagination from '../components/OrderPagination';
import OrderSkeleton from '../components/OrderSkeleton';
import AccountNavigation from '@/components/common/AccountNavigation';
import { OrderStatusType } from '../types/order';

export function OrdersPage() {
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<OrderStatusType | 'ALL'>('ALL');

  const {
    orders,
    pageNumber,
    totalPages,
    isLoading,
  } = useOrders({ page, size: 10, sortBy: 'createdAt', sortDirection: 'desc' });

  // Client-side filtering across the current paginated view
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = searchTerm.trim() === '' ||
      order.orderNumber.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const matchesStatus = selectedStatus === 'ALL' || order.orderStatus === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedStatus('ALL');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-black text-white">Order History</h1>
        <p className="text-xs text-slate-400 mt-1">
          Review all previous replacement part orders, fulfillment statuses, and tracking details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <AccountNavigation currentPath="/orders" />
        </div>

        <div className="lg:col-span-3 space-y-4">
          <OrderFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            onReset={handleResetFilters}
          />

          {isLoading ? (
            <OrderSkeleton />
          ) : (
            <>
              <OrderList orders={filteredOrders} />
              <OrderPagination
                currentPage={pageNumber}
                totalPages={totalPages}
                onPageChange={(p) => setPage(p)}
                isFirst={pageNumber === 0}
                isLast={pageNumber >= totalPages - 1}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrdersPage;
