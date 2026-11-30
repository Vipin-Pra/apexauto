import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Wrench, User, Search, Menu, X, LogOut, Shield } from 'lucide-react';
import DesktopNavigation from './DesktopNavigation';
import MobileNavigation from './MobileNavigation';
import CartIcon from './CartIcon';
import VehicleBadge from './VehicleBadge';
import useAuth from '@/features/authentication/hooks/useAuth';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?query=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleScrollToVehicleSelector = () => {
    const el = document.getElementById('ymm-selector-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#ymm-selector-section');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Top Banner */}
      <div className="bg-slate-900 border-b border-slate-800/60 text-xs text-slate-400 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Live Catalog & Authoritative YMM Fitment Engine</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-400">
            <span>Support: +1 (800) 555-AUTO</span>
            <span>•</span>
            <span>OEM & Certified Aftermarket Spares</span>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xl font-black tracking-wider uppercase text-white flex items-center gap-1">
              Apex<span className="text-amber-500">Auto</span>
            </div>
            <div className="text-[10px] tracking-widest text-slate-400 font-semibold uppercase">
              Precision Parts & Fitment
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <DesktopNavigation />

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-sm mx-2">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search parts, SKU, OEM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </form>

        {/* Selected Vehicle Garage Pill */}
        <div className="hidden sm:flex items-center">
          <VehicleBadge onOpenSelector={handleScrollToVehicleSelector} />
        </div>

        {/* Actions (Cart & User) */}
        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition-colors"
                aria-expanded={userDropdownOpen}
              >
                <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px]">
                  {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="max-w-[100px] truncate hidden xl:inline">{user.fullName}</span>
                {user.role === 'ADMIN' && (
                  <span className="text-[9px] bg-red-500/20 text-red-400 px-1 py-0.5 rounded font-mono font-bold">
                    ADMIN
                  </span>
                )}
              </button>

              {userDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setUserDropdownOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl py-2 z-50 text-xs">
                    <div className="px-4 py-2 border-b border-slate-800/80">
                      <div className="font-bold text-white truncate">{user.fullName}</div>
                      <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                      {user.role === 'ADMIN' && (
                        <div className="mt-1 flex items-center gap-1 text-[10px] text-red-400 font-mono">
                          <Shield className="w-3 h-3" />
                          <span>Admin Access</span>
                        </div>
                      )}
                    </div>

                    {(user.role === 'ADMIN' || user.role === 'ROLE_ADMIN') && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block px-4 py-2 text-amber-400 font-bold hover:bg-slate-800 transition-colors border-b border-slate-800"
                      >
                        Admin Console
                      </Link>
                    )}

                    <Link
                      to="/account"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      Account Dashboard
                    </Link>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      My Orders
                    </Link>

                    <Link
                      to="/cart"
                      onClick={() => setUserDropdownOpen(false)}
                      className="block px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      Shopping Cart
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-red-400 hover:bg-slate-800 hover:text-red-300 flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 py-1.5 px-3 text-xs font-bold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors"
            >
              <User className="w-4 h-4 text-amber-500" />
              <span>Sign In</span>
            </Link>
          )}

          <CartIcon />

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onOpenVehicleSelector={handleScrollToVehicleSelector}
      />
    </header>
  );
}

export default Navbar;
