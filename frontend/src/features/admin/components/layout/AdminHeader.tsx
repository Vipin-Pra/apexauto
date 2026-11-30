import { Menu, LogOut, Bell, Shield } from 'lucide-react';
import { useAuthStore } from '@/features/authentication/store/authStore';
import { queryClient } from '@/app/providers';
import { useNavigate } from 'react-router-dom';
import AdminBreadcrumbs from './AdminBreadcrumbs';

interface AdminHeaderProps {
  onToggleSidebar: () => void;
}

export function AdminHeader({ onToggleSidebar }: AdminHeaderProps) {
  const navigate = useNavigate();
  const { user, clearAuthentication } = useAuthStore();

  const handleLogout = () => {
    clearAuthentication();
    queryClient.clear();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <AdminBreadcrumbs />
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications (documented placeholder per prompt rules) */}
        <div
          title="Notifications (Backend notification engine pending)"
          className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500" />
        </div>

        {/* Admin Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
          <Shield className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs font-semibold text-slate-200">{user?.fullName || 'Admin'}</span>
          <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
            {user?.role || 'ADMIN'}
          </span>
        </div>

        {/* Quick Sign Out */}
        <button
          onClick={handleLogout}
          title="Sign out of administrative session"
          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          aria-label="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
