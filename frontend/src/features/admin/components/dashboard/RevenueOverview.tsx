import { DollarSign, TrendingUp, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';

interface RevenueOverviewProps {
  totalRevenue: number;
  totalOrders: number;
}

export function RevenueOverview({ totalRevenue, totalOrders }: RevenueOverviewProps) {
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return (
    <div className="card-automotive p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>Revenue & Financial Summary</span>
          </h2>
          <p className="text-xs text-slate-400">
            Authoritative, verified payments calculated directly from paid orders in the database.
          </p>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Stripe Synchronized</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] font-semibold text-slate-400 uppercase">Gross Paid Revenue</div>
          <div className="text-2xl font-black text-white mt-1">{formatCurrency(totalRevenue)}</div>
          <div className="text-[11px] text-emerald-400 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Confirmed via Webhook</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] font-semibold text-slate-400 uppercase">Total Completed Orders</div>
          <div className="text-2xl font-black text-white mt-1">{totalOrders}</div>
          <div className="text-[11px] text-slate-400 mt-1">Processed orders across system</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] font-semibold text-slate-400 uppercase">Average Order Value (AOV)</div>
          <div className="text-2xl font-black text-amber-400 mt-1">{formatCurrency(avgOrderValue)}</div>
          <div className="text-[11px] text-slate-400 mt-1">Per paid customer transaction</div>
        </div>
      </div>
    </div>
  );
}

export default RevenueOverview;
