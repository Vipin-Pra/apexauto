import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import OrdersPage from './OrdersPage';
import orderService from '../services/orderService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/orderService', () => ({
  default: {
    getMyOrders: vi.fn(),
  },
}));

const mockOrdersResponse = {
  content: [
    {
      id: 101,
      orderNumber: 'ORD-20261122-ABC12345',
      totalAmount: 220.0,
      orderStatus: 'PROCESSING' as const,
      paymentStatus: 'PAID' as const,
      shippingAddress: '123 Motor St, Austin, TX',
      createdAt: '2026-11-22T08:30:00',
      items: [
        {
          id: 1,
          productId: 10,
          productName: 'Heavy Duty Alternator',
          sku: 'ALT-100',
          unitPrice: 220.0,
          quantity: 1,
          lineTotal: 220.0,
        },
      ],
    },
    {
      id: 102,
      orderNumber: 'ORD-20261122-XYZ98765',
      totalAmount: 85.0,
      orderStatus: 'DELIVERED' as const,
      paymentStatus: 'PAID' as const,
      shippingAddress: '123 Motor St, Austin, TX',
      createdAt: '2026-11-21T14:15:00',
      items: [
        {
          id: 2,
          productId: 15,
          productName: 'Oil Filter Set',
          sku: 'FLT-015',
          unitPrice: 85.0,
          quantity: 1,
          lineTotal: 85.0,
        },
      ],
    },
  ],
  pageNumber: 0,
  pageSize: 10,
  totalElements: 2,
  totalPages: 1,
  isLast: true,
};

describe('OrdersPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Driver Dave', email: 'dave@auto.com', role: 'CUSTOMER' },
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('renders order list with references, status badges, and total amounts', async () => {
    vi.mocked(orderService.getMyOrders).mockResolvedValueOnce(mockOrdersResponse);

    render(
      <MemoryRouter>
        <Providers>
          <OrdersPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-ABC12345')).toBeInTheDocument();
      expect(screen.getByText('ORD-20261122-XYZ98765')).toBeInTheDocument();
      expect(screen.getByText('$220.00')).toBeInTheDocument();
      expect(screen.getByText('$85.00')).toBeInTheDocument();
    });
  });

  it('filters order list by search term', async () => {
    vi.mocked(orderService.getMyOrders).mockResolvedValueOnce(mockOrdersResponse);

    render(
      <MemoryRouter>
        <Providers>
          <OrdersPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-ABC12345')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/Search by order #/i);
    fireEvent.change(searchInput, { target: { value: 'XYZ98765' } });

    await waitFor(() => {
      expect(screen.queryByText('ORD-20261122-ABC12345')).not.toBeInTheDocument();
      expect(screen.getByText('ORD-20261122-XYZ98765')).toBeInTheDocument();
    });
  });

  it('renders empty orders view when order history has no records', async () => {
    vi.mocked(orderService.getMyOrders).mockResolvedValueOnce({
      content: [],
      pageNumber: 0,
      pageSize: 10,
      totalElements: 0,
      totalPages: 0,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <OrdersPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/no orders found/i)).toBeInTheDocument();
      expect(screen.getByText(/start shopping/i)).toBeInTheDocument();
    });
  });
});
