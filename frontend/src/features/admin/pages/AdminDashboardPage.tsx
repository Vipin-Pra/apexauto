import { useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Clock,
  AlertTriangle,
  RotateCcw,
  Loader2,
} from 'lucide-react';
import useAdminDashboard from '../hooks/useAdminDashboard';
import useAdminOrders from '../hooks/useAdminOrders';
import StatCard from '../components/dashboard/StatCard';
import RevenueOverview from '../components/dashboard/RevenueOverview';
import RecentOrders from '../components/dashboard/RecentOrders';
import LowStockAlert from '../components/dashboard/LowStockAlert';
import { formatCurrency } from '@/utils/formatters';

export function AdminDashboardPage() {
  const { stats, isLoading: isStatsLoading, isError: isStatsError, refetchStats } = useAdminDashboard();
  const { orders, isLoading: isOrdersLoading } = useAdminOrders({ size: 5 });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refetchStats();
    } finally {
      setIsRefreshing(false);
    }
  };

  if (isStatsLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        <span className="text-xs text-slate-400 font-medium">Loading administrative business metrics...</span>
      </div>
    );
  }

  if (isStatsError || !stats) {
    return (
      <div className="card-automotive p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-white">Dashboard Statistics Unavailable</h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Could not communicate with the backend administrative statistics service. Verify server health and
          permissions.
        </p>
        <button
          onClick={handleRefresh}
          className="btn-primary py-2 px-4 text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Retry Loading</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Welcome & Refresh Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-black text-white tracking-tight">Executive Dashboard</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time business performance, inventory status, and order fulfillment tracking.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="btn-secondary py-1.5 px-3 text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-amber-500' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Low Stock Warning Banner */}
      <LowStockAlert lowStockCount={stats.lowStockProducts} />

      {/* 6 Key Performance Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Paid Revenue"
          value={formatCurrency(stats.totalRevenue)}
          subtitle="Verified gross sales"
          icon={DollarSign}
          variant="emerald"
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          subtitle="Lifetime customer orders"
          icon={ShoppingBag}
          variant="indigo"
        />
        <StatCard
          title="Catalog Parts"
          value={stats.totalProducts}
          subtitle="Total spare parts listed"
          icon={Package}
          variant="amber"
        />
        <StatCard
          title="Registered Users"
          value={stats.totalUsers}
          subtitle="Customer accounts"
          icon={Users}
          variant="default"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          subtitle="Awaiting processing"
          icon={Clock}
          variant="amber"
        />
        <StatCard
          title="Low Stock Alert"
          value={stats.lowStockProducts}
          subtitle="≤ 10 units remaining"
          icon={AlertTriangle}
          variant={stats.lowStockProducts > 0 ? 'rose' : 'emerald'}
        />
      </div>

      {/* Revenue & AOV Analysis */}
      <RevenueOverview totalRevenue={stats.totalRevenue} totalOrders={stats.totalOrders} />

      {/* Recent Orders Activity */}
      <RecentOrders orders={orders} isLoading={isOrdersLoading} />
    </div>
  );
}

export default AdminDashboardPage;
