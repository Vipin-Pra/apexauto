import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavItem {
  label: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Shop Parts', path: '/shop' },
  { label: 'Categories', path: '/shop#categories' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function DesktopNavigation() {
  return (
    <nav className="hidden lg:flex items-center gap-1">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              isActive
                ? 'text-amber-400 bg-slate-900 border border-slate-800'
                : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default DesktopNavigation;
