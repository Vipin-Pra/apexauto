import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import OrderDetailsPage from './OrderDetailsPage';
import orderService from '../services/orderService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/orderService', () => ({
  default: {
    getMyOrderById: vi.fn(),
  },
}));

const mockOrderDetail = {
  id: 101,
  orderNumber: 'ORD-20261122-SPEC001',
  totalAmount: 189.99,
  orderStatus: 'PROCESSING' as const,
  paymentStatus: 'PAID' as const,
  shippingAddress: 'Jane Mechanic, 789 Piston Rd, Indianapolis, IN 46201, United States',
  createdAt: '2026-11-22T11:45:00',
  items: [
    {
      id: 1,
      productId: 10,
      productName: 'High Performance Alternator',
      sku: 'PRD-10',
      unitPrice: 189.99,
      quantity: 1,
      lineTotal: 189.99,
    },
  ],
};

describe('OrderDetailsPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Jane Mechanic', email: 'jane@apexauto.com', role: 'CUSTOMER' },
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('retrieves and displays order snapshot items, address, timeline and payment info', async () => {
    vi.mocked(orderService.getMyOrderById).mockResolvedValueOnce(mockOrderDetail);

    render(
      <MemoryRouter initialEntries={['/orders/101']}>
        <Providers>
          <Routes>
            <Route path="/orders/:id" element={<OrderDetailsPage />} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-SPEC001')).toBeInTheDocument();
      expect(screen.getByText('High Performance Alternator')).toBeInTheDocument();
      expect(screen.getByText('PRD-10')).toBeInTheDocument();
      expect(screen.getByText(/Jane Mechanic, 789 Piston Rd/i)).toBeInTheDocument();
      expect(screen.getAllByText('$189.99').length).toBeGreaterThan(0);
      expect(screen.getByText('Order Fulfillment Status')).toBeInTheDocument();
    });
  });

  it('renders order not found error when user tries to access unauthorized order', async () => {
    vi.mocked(orderService.getMyOrderById).mockRejectedValueOnce({
      isAxiosError: true,
      response: {
        status: 404,
        data: {
          message: 'Order not found or does not belong to your account',
        },
      },
    });

    render(
      <MemoryRouter initialEntries={['/orders/999']}>
        <Providers>
          <Routes>
            <Route path="/orders/:id" element={<OrderDetailsPage />} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /order not found/i })).toBeInTheDocument();
      expect(screen.getByText(/does not belong to your account/i)).toBeInTheDocument();
    });
  });
});
