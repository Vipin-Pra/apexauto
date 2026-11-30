import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, User, Package, LogOut } from 'lucide-react';
import useAuth from '@/features/authentication/hooks/useAuth';

interface AccountNavigationProps {
  currentPath?: string;
}

export function AccountNavigation({ currentPath = '/account' }: AccountNavigationProps) {
  const { logout, user } = useAuth();

  const links = [
    { label: 'Overview', to: '/account', icon: LayoutDashboard },
    { label: 'My Profile', to: '/profile', icon: User },
    { label: 'My Orders', to: '/orders', icon: Package },
  ];

  return (
    <div className="card-automotive p-4 space-y-4">
      {/* Customer Info Header */}
      {user && (
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-[10px] uppercase font-bold text-slate-500">Account</div>
          <div className="text-sm font-bold text-white truncate">{user.fullName}</div>
          <div className="text-[11px] text-slate-400 truncate font-mono">{user.email}</div>
        </div>
      )}

      {/* Nav Menu */}
      <nav className="space-y-1 text-xs">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = currentPath === link.to;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg font-semibold transition-colors ${
                isActive
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-left"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Log Out</span>
        </button>
      </nav>
    </div>
  );
}

export default AccountNavigation;
