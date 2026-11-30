import React from 'react';
import { Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomerOrder } from '../types/order';
import OrderCard from './OrderCard';

interface OrderListProps {
  orders: CustomerOrder[];
}

export function OrderList({ orders }: OrderListProps) {
  if (orders.length === 0) {
    return (
      <div className="card-automotive text-center py-16 px-4 space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mx-auto">
          <Package className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white">No Orders Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You haven't placed any orders yet, or no orders match your search criteria.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/shop"
            className="btn-primary py-2 px-5 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}

export default OrderList;
