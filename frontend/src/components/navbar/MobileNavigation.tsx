import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, User, ShoppingCart, Car, LogOut, Shield } from 'lucide-react';
import useVehicleStore from '@/store/vehicleStore';
import useAuth from '@/features/authentication/hooks/useAuth';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  onOpenVehicleSelector: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenVehicleSelector,
}: MobileNavigationProps) {
  const { selectedVehicle, clearVehicle } = useVehicleStore();
  const { user, isAuthenticated, logout } = useAuth();

  if (!isOpen) return null;

  return (
    <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-6 space-y-4 shadow-2xl">
      {/* Mobile Search */}
      <form onSubmit={onSearchSubmit} className="relative">
        <input
          type="text"
          placeholder="Search by part, SKU, or OEM..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
      </form>

      {/* Selected Vehicle / Garage mobile banner */}
      <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Car className="w-4 h-4 text-amber-500 shrink-0" />
          <div className="text-xs">
            <div className="text-[10px] uppercase font-bold text-slate-500">My Vehicle</div>
            {selectedVehicle ? (
              <div className="font-semibold text-emerald-400 truncate max-w-[180px]">
                {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}
              </div>
            ) : (
              <div className="text-slate-300">No Vehicle Selected</div>
            )}
          </div>
        </div>

        {selectedVehicle ? (
          <button
            onClick={() => clearVehicle()}
            className="text-xs text-red-400 hover:text-red-300 px-2 py-1"
          >
            Clear
          </button>
        ) : (
          <button
            onClick={() => {
              onClose();
              onOpenVehicleSelector();
            }}
            className="btn-primary text-[10px] py-1 px-2.5"
          >
            Select
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-1 text-sm font-medium">
        <NavLink
          to="/"
          onClick={onClose}
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg transition-colors ${
              isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          onClick={onClose}
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg transition-colors ${
              isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
            }`
          }
        >
          Shop All Parts
        </NavLink>
        <NavLink
          to="/cart"
          onClick={onClose}
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
              isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
            }`
          }
        >
          <span className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            <span>Shopping Cart</span>
          </span>
        </NavLink>

        {isAuthenticated && user ? (
          <div className="pt-2 border-t border-slate-800 space-y-1">
            <div className="px-3 py-1.5 text-xs text-slate-400">
              Signed in as <span className="text-white font-bold">{user.fullName}</span>
            </div>
            {(user.role === 'ADMIN' || user.role === 'ROLE_ADMIN') && (
              <NavLink
                to="/admin/dashboard"
                onClick={onClose}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    isActive ? 'text-amber-400 bg-slate-900 font-bold' : 'text-amber-400 hover:bg-slate-900'
                  }`
                }
              >
                <Shield className="w-4 h-4 text-amber-500" />
                <span>Admin Console</span>
              </NavLink>
            )}
            <NavLink
              to="/account"
              onClick={onClose}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <User className="w-4 h-4" />
              <span>Account Dashboard</span>
            </NavLink>
            <NavLink
              to="/profile"
              onClick={onClose}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <User className="w-4 h-4" />
              <span>My Profile</span>
            </NavLink>
            <NavLink
              to="/orders"
              onClick={onClose}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
                }`
              }
            >
              <ShoppingCart className="w-4 h-4" />
              <span>My Orders</span>
            </NavLink>
            <button
              onClick={() => {
                onClose();
                logout();
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-slate-900 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        ) : (
          <NavLink
            to="/login"
            onClick={onClose}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                isActive ? 'text-amber-400 bg-slate-900' : 'text-slate-300 hover:bg-slate-900'
              }`
            }
          >
            <User className="w-4 h-4" />
            <span>Sign In</span>
          </NavLink>
        )}
      </nav>
    </div>
  );
}

export default MobileNavigation;
