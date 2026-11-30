import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AccountDashboardPage from './AccountDashboardPage';
import profileService from '../services/profileService';
import orderService from '@/features/orders/services/orderService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/profileService', () => ({
  default: {
    getProfile: vi.fn(),
    updateProfile: vi.fn(),
  },
}));

vi.mock('@/features/orders/services/orderService', () => ({
  default: {
    getMyOrders: vi.fn(),
  },
}));

const mockProfile = {
  id: 1,
  fullName: 'Master Mechanic',
  email: 'mechanic@apexauto.com',
  phone: '+1 555 987 6543',
  role: 'CUSTOMER' as const,
};

const mockOrders = {
  content: [
    {
      id: 10,
      orderNumber: 'ORD-20261122-RECENT01',
      totalAmount: 145.5,
      orderStatus: 'DELIVERED' as const,
      paymentStatus: 'PAID' as const,
      shippingAddress: '123 Speed Way, Detroit, MI',
      createdAt: '2026-11-22T10:00:00',
      items: [
        {
          id: 1,
          productId: 5,
          productName: 'Ceramic Brake Pads',
          sku: 'BRK-005',
          unitPrice: 145.5,
          quantity: 1,
          lineTotal: 145.5,
        },
      ],
    },
  ],
  pageNumber: 0,
  pageSize: 3,
  totalElements: 1,
  totalPages: 1,
  isLast: true,
};

describe('AccountDashboardPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: mockProfile,
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('renders customer dashboard with user profile info and recent orders', async () => {
    vi.mocked(profileService.getProfile).mockResolvedValueOnce(mockProfile);
    vi.mocked(orderService.getMyOrders).mockResolvedValueOnce(mockOrders);

    render(
      <MemoryRouter>
        <Providers>
          <AccountDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Welcome back, Master Mechanic!/i)).toBeInTheDocument();
      expect(screen.getByText('ORD-20261122-RECENT01')).toBeInTheDocument();
      expect(screen.getByText(/Total Lifetime Orders/i)).toBeInTheDocument();
    });
  });

  it('renders empty recent orders state when customer has no orders', async () => {
    vi.mocked(profileService.getProfile).mockResolvedValueOnce(mockProfile);
    vi.mocked(orderService.getMyOrders).mockResolvedValueOnce({
      content: [],
      pageNumber: 0,
      pageSize: 3,
      totalElements: 0,
      totalPages: 0,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AccountDashboardPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/no orders placed yet/i)).toBeInTheDocument();
      expect(screen.getByText(/browse catalog/i)).toBeInTheDocument();
    });
  });
});
