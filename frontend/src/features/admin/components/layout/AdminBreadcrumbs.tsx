import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const routeNameMap: Record<string, string> = {
  admin: 'Admin Console',
  dashboard: 'Dashboard',
  products: 'Products',
  new: 'Create Product',
  edit: 'Edit Product',
  inventory: 'Inventory',
  fitments: 'Fitment Compatibility',
  orders: 'Orders',
};

export function AdminBreadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs text-slate-400">
      <Link
        to="/admin/dashboard"
        className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span className="sr-only">Admin Home</span>
      </Link>

      {pathnames.map((segment, index) => {
        const isLast = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const name = routeNameMap[segment] || (!isNaN(Number(segment)) ? `#${segment}` : segment);

        return (
          <React.Fragment key={to}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            {isLast ? (
              <span className="font-semibold text-amber-400">{name}</span>
            ) : (
              <Link to={to} className="hover:text-slate-200 transition-colors">
                {name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default AdminBreadcrumbs;
