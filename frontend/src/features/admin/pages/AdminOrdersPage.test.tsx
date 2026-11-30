import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AdminOrdersPage from './AdminOrdersPage';
import AdminOrderDetailsPage from './AdminOrderDetailsPage';
import adminOrderService from '../services/adminOrderService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/adminOrderService', () => ({
  default: {
    getOrders: vi.fn(),
    getOrderById: vi.fn(),
    updateOrderStatus: vi.fn(),
  },
}));

const mockOrders = [
  {
    id: 101,
    orderNumber: 'ORD-20261122-ADM01',
    customerId: 5,
    customerEmail: 'sam@customparts.com',
    customerName: 'Sam Wheeler',
    totalAmount: 249.99,
    orderStatus: 'PROCESSING' as const,
    paymentStatus: 'PAID' as const,
    shippingAddress: 'Sam Wheeler, 100 Motor Way, Detroit, MI 48201',
    createdAt: '2026-11-22T10:00:00',
    itemsCount: 2,
  },
];

const mockOrderDetail = {
  id: 101,
  orderNumber: 'ORD-20261122-ADM01',
  totalAmount: 249.99,
  orderStatus: 'PROCESSING' as const,
  paymentStatus: 'PAID' as const,
  shippingAddress: 'Sam Wheeler, 100 Motor Way, Detroit, MI 48201',
  createdAt: '2026-11-22T10:00:00',
  items: [
    {
      id: 1,
      productId: 20,
      productName: 'Heavy Duty Strut Assembly',
      sku: 'STR-HD-020',
      unitPrice: 124.995,
      quantity: 2,
      lineTotal: 249.99,
    },
  ],
};

describe('Admin Order Fulfillment & Details', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });
  });

  it('renders administrative order list with customer details, statuses, and manage action', async () => {
    vi.mocked(adminOrderService.getOrders).mockResolvedValueOnce({
      content: mockOrders,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 1,
      totalPages: 1,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminOrdersPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-ADM01')).toBeInTheDocument();
      expect(screen.getByText('Sam Wheeler')).toBeInTheDocument();
      expect(screen.getByText('sam@customparts.com')).toBeInTheDocument();
      expect(screen.getByText('$249.99')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /manage/i })).toBeInTheDocument();
    });
  });

  it('displays historical snapshot items and allows permitted fulfillment status transition to SHIPPED', async () => {
    vi.mocked(adminOrderService.getOrderById).mockResolvedValueOnce(mockOrderDetail);
    vi.mocked(adminOrderService.updateOrderStatus).mockResolvedValueOnce({
      ...mockOrderDetail,
      orderStatus: 'SHIPPED',
    });

    render(
      <MemoryRouter initialEntries={['/admin/orders/101']}>
        <Providers>
          <Routes>
            <Route path="/admin/orders/:id" element={<AdminOrderDetailsPage />} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-ADM01')).toBeInTheDocument();
      expect(screen.getByText('Heavy Duty Strut Assembly')).toBeInTheDocument();
      expect(screen.getByText('STR-HD-020')).toBeInTheDocument();
      expect(screen.getByText(/100 Motor Way, Detroit/i)).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /update fulfillment status/i })).toBeInTheDocument();
    });

    const statusSelect = screen.getByRole('combobox');
    fireEvent.change(statusSelect, { target: { value: 'SHIPPED' } });

    const updateBtn = screen.getByRole('button', { name: /update fulfillment/i });
    fireEvent.click(updateBtn);

    await waitFor(() => {
      expect(adminOrderService.updateOrderStatus).toHaveBeenCalledWith(101, {
        orderStatus: 'SHIPPED',
      });
    });
  });

  it('prevents fulfillment transition on unpaid orders due to payment safety rules', async () => {
    const unpaidOrder = {
      ...mockOrderDetail,
      orderStatus: 'PENDING' as const,
      paymentStatus: 'PENDING' as const, // Unpaid
    };

    vi.mocked(adminOrderService.getOrderById).mockResolvedValueOnce(unpaidOrder);

    render(
      <MemoryRouter initialEntries={['/admin/orders/101']}>
        <Providers>
          <Routes>
            <Route path="/admin/orders/:id" element={<AdminOrderDetailsPage />} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('ORD-20261122-ADM01')).toBeInTheDocument();
    });

    const statusSelect = screen.getByRole('combobox');
    fireEvent.change(statusSelect, { target: { value: 'PROCESSING' } });

    const updateBtn = screen.getByRole('button', { name: /update fulfillment/i });
    fireEvent.click(updateBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/cannot transition an unpaid order to a fulfilled status without verified stripe payment/i)
      ).toBeInTheDocument();
      expect(adminOrderService.updateOrderStatus).not.toHaveBeenCalled();
    });
  });
});
