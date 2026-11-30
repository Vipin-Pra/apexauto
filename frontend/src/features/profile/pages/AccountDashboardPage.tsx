import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, User, ShoppingBag, ShieldCheck } from 'lucide-react';
import useProfile from '@/features/profile/hooks/useProfile';
import useOrders from '@/features/orders/hooks/useOrders';
import AccountNavigation from '@/components/common/AccountNavigation';
import OrderCard from '@/features/orders/components/OrderCard';
import ProfileSkeleton from '@/features/profile/components/ProfileSkeleton';

export function AccountDashboardPage() {
  const { profile, isLoading: loadingProfile } = useProfile();
  const { orders, totalElements, isLoading: loadingOrders } = useOrders({ page: 0, size: 3 });

  if (loadingProfile || loadingOrders) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome Banner */}
      <div className="card-automotive p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-amber-500/20">
        <div>
          <div className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">
            Customer Dashboard
          </div>
          <h1 className="text-2xl font-black text-white mt-0.5">
            Welcome back, {profile?.fullName || 'Customer'}!
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Signed in as <span className="font-mono text-slate-200">{profile?.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/shop"
            className="btn-primary py-2 px-4 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Browse Parts</span>
          </Link>
        </div>
      </div>

      {/* Main Grid: Navigation + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <AccountNavigation currentPath="/account" />
        </div>

        <div className="lg:col-span-3 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card-automotive p-4 space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-500">Total Lifetime Orders</div>
              <div className="text-2xl font-black text-white font-mono">{totalElements}</div>
              <div className="text-[11px] text-slate-400">Recorded in MySQL database</div>
            </div>

            <div className="card-automotive p-4 space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-500">Account Type</div>
              <div className="text-2xl font-black text-amber-400 font-mono">{profile?.role || 'CUSTOMER'}</div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Active Status</span>
              </div>
            </div>

            <div className="card-automotive p-4 space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-500">Contact Number</div>
              <div className="text-sm font-bold text-white truncate pt-1">
                {profile?.phone || 'No phone saved'}
              </div>
              <Link to="/profile" className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 pt-0.5">
                <User className="w-3 h-3" />
                <span>Update profile</span>
              </Link>
            </div>
          </div>

          {/* Recent Orders Overview */}
          <div className="card-automotive p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-500" />
                  <span>Recent Orders</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Latest spare part orders placed on ApexAuto.
                </p>
              </div>

              {orders.length > 0 && (
                <Link
                  to="/orders"
                  className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
                >
                  <span>View All ({totalElements})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-10 space-y-3">
                <Package className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-300">No orders placed yet</p>
                <p className="text-xs text-slate-500">
                  Select your vehicle and start shopping for precision compatible parts.
                </p>
                <Link
                  to="/shop"
                  className="btn-primary py-2 px-4 text-xs font-bold inline-flex items-center gap-2 mt-2"
                >
                  <span>Browse Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountDashboardPage;
