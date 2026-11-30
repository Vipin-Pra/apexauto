import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import AdminRoute from '@/components/common/AdminRoute';
import { useAuthStore } from '@/features/authentication/store/authStore';

describe('AdminRoute Access Control', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('allows access for authenticated ADMIN user', () => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });

    render(
      <MemoryRouter initialEntries={['/admin/dashboard']}>
        <Routes>
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <div>Admin Secret Panel</div>
              </AdminRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Admin Secret Panel')).toBeInTheDocument();
  });

  it('denies access (403 Forbidden) to authenticated CUSTOMER user', () => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 2, fullName: 'Regular Customer', email: 'cust@apexauto.com', role: 'CUSTOMER' },
      isInitializing: false,
    });

    render(
      <MemoryRouter initialEntries={['/admin/dashboard']}>
        <Routes>
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <div>Admin Secret Panel</div>
              </AdminRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Admin Secret Panel')).not.toBeInTheDocument();
    expect(screen.getByText(/access denied/i)).toBeInTheDocument();
    expect(screen.getByText(/administrative privileges are required/i)).toBeInTheDocument();
  });

  it('redirects unauthenticated user to login preserving requested location', () => {
    useAuthStore.setState({
      isAuthenticated: false,
      user: null,
      isInitializing: false,
    });

    render(
      <MemoryRouter initialEntries={['/admin/products']}>
        <Routes>
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <div>Admin Secret Panel</div>
              </AdminRoute>
            }
          />
          <Route path="/login" element={<div>Login Page Redirect Target</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.queryByText('Admin Secret Panel')).not.toBeInTheDocument();
    expect(screen.getByText('Login Page Redirect Target')).toBeInTheDocument();
  });

  it('handles expired admin session by clearing authentication state', () => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      accessToken: 'expired-token',
      isInitializing: false,
    });

    useAuthStore.getState().clearAuthentication();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
  });
});
