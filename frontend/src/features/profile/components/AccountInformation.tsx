import React from 'react';
import { ShieldAlert, Info, Key, FileText } from 'lucide-react';

export function AccountInformation() {
  return (
    <div className="card-automotive p-6 space-y-4">
      <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
        <Info className="w-4 h-4 text-amber-500" />
        <span>Security & Integration Notes</span>
      </h3>

      <div className="space-y-3 text-xs text-slate-400 leading-relaxed">
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800">
          <Key className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-slate-200">Session Security</div>
            <div>
              Your session is authenticated via stateless HMAC-SHA256 JWT tokens. Refresh tokens rotate securely in tab-scoped storage.
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800">
          <FileText className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-slate-200">Historical Order Records</div>
            <div>
              Orders preserve exact purchase-time snapshots of product names, OEM part numbers, unit prices, and delivery addresses.
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800">
          <ShieldAlert className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-slate-200">Ownership Protection</div>
            <div>
              The backend strictly verifies order ownership against your authenticated identity. Direct URL lookups for unowned orders are rejected with HTTP 404.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccountInformation;
