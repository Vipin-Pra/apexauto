import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from '@/components/common/ProtectedRoute';
import AdminRoute from '@/components/common/AdminRoute';
import { useAuthStore } from '@/features/authentication/store/authStore';

describe('Route Guards', () => {
  beforeEach(() => {
    useAuthStore.getState().clearAuthentication();
  });

  describe('ProtectedRoute', () => {
    it('redirects unauthenticated user to /login', () => {
      useAuthStore.setState({ isInitializing: false, isAuthenticated: false, user: null });

      render(
        <MemoryRouter initialEntries={['/cart']}>
          <Routes>
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <div>Protected Cart Content</div>
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<div>Login Page Target</div>} />
          </Routes>
        </MemoryRouter>
      );

      expect(screen.getByText('Login Page Target')).toBeInTheDocument();
      expect(screen.queryByText('Protected Cart Content')).not.toBeInTheDocument();
    });

    it('renders protected content when user is authenticated', () => {
      useAuthStore.setState({
        isInitializing: false,
        isAuthenticated: true,
        user: { id: 1, fullName: 'Bob', email: 'bob@auto.com', role: 'CUSTOMER' },
      });

      render(
        <MemoryRouter initialEntries={['/cart']}>
          <Routes>
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <div>Protected Cart Content</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      );

      expect(screen.getByText('Protected Cart Content')).toBeInTheDocument();
    });
  });

  describe('AdminRoute', () => {
    it('shows Access Denied when non-admin customer accesses admin route', () => {
      useAuthStore.setState({
        isInitializing: false,
        isAuthenticated: true,
        user: { id: 2, fullName: 'Regular Customer', email: 'cust@auto.com', role: 'CUSTOMER' },
      });

      render(
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <div>Admin Secret Dashboard</div>
                </AdminRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      );

      expect(screen.getByText(/access denied/i)).toBeInTheDocument();
      expect(screen.queryByText('Admin Secret Dashboard')).not.toBeInTheDocument();
    });
  });
});
