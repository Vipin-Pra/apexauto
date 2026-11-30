import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AdminDashboardPage from './AdminDashboardPage';
import adminService from '../services/adminService';
import adminOrderService from '../services/adminOrderService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/adminService', () => ({
  default: {
    getDashboardStatistics: vi.fn(),
  },
}));

vi.mock('../services/adminOrderService', () => ({
  default: {
    getOrders: vi.fn(),
  },
}));

const mockStats = {
  totalUsers: 142,
  totalProducts: 48,
  totalOrders: 320,
  totalRevenue: 54290.5,
  pendingOrders: 5,
  lowStockProducts: 3,
};

describe('AdminDashboardPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin Chief', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });
    vi.mocked(adminOrderService.getOrders).mockResolvedValue({
      content: [],
      pageNumber: 0,
      pageSize: 5,
      totalElements: 0,
      totalPages: 0,
      isLast: true,
    });
  });

  it('retrieves and displays live dashboard statistics and revenue overview', async () => {
    vi.mocked(adminService.getDashboardStatistics).mockResolvedValueOnce(mockStats);

    render(
      <MemoryRouter>
        <Providers>
          <AdminDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Executive Dashboard')).toBeInTheDocument();
      expect(screen.getAllByText('$54,290.50').length).toBeGreaterThan(0);
      expect(screen.getByText('142')).toBeInTheDocument();
      expect(screen.getByText('48')).toBeInTheDocument();
      expect(screen.getAllByText('320').length).toBeGreaterThan(0);
      expect(screen.getByText(/critical inventory notice/i)).toBeInTheDocument();
    });
  });

  it('renders loading indicator while statistics query is in flight', () => {
    vi.mocked(adminService.getDashboardStatistics).mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <Providers>
          <AdminDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/loading administrative business metrics/i)).toBeInTheDocument();
  });

  it('handles backend API failure with error banner and retry option', async () => {
    vi.mocked(adminService.getDashboardStatistics).mockRejectedValueOnce(
      new Error('Internal Server Error 500')
    );

    render(
      <MemoryRouter>
        <Providers>
          <AdminDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/dashboard statistics unavailable/i)).toBeInTheDocument();
      expect(screen.getByText(/retry loading/i)).toBeInTheDocument();
    });
  });

  it('renders zeroed statistics gracefully when database is empty', async () => {
    vi.mocked(adminService.getDashboardStatistics).mockResolvedValueOnce({
      totalUsers: 0,
      totalProducts: 0,
      totalOrders: 0,
      totalRevenue: 0,
      pendingOrders: 0,
      lowStockProducts: 0,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText('$0.00').length).toBeGreaterThan(0);
      expect(screen.queryByText(/critical inventory notice/i)).not.toBeInTheDocument();
    });
  });
});
