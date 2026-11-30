import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import PaymentSuccessPage from './PaymentSuccessPage';
import paymentService from '../services/paymentService';

vi.mock('../services/paymentService', () => ({
  default: {
    getOrderById: vi.fn(),
    getLatestOrder: vi.fn(),
  },
}));

const mockPaidOrder = {
  id: 100,
  orderNumber: 'ORD-20261122-12345678',
  totalAmount: 189.99,
  orderStatus: 'PROCESSING' as const,
  paymentStatus: 'PAID' as const,
  shippingAddress: 'John Doe, Phone: 1234567890, 456 Engine Way, Detroit, MI 48201, United States',
  createdAt: '2026-11-22T12:00:00',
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

describe('PaymentSuccessPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  it('renders verified payment confirmation and order summary when status is PAID', async () => {
    vi.mocked(paymentService.getOrderById).mockResolvedValueOnce(mockPaidOrder);

    render(
      <MemoryRouter initialEntries={['/payment/success?orderId=100']}>
        <Providers>
          <PaymentSuccessPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/payment confirmed!/i)).toBeInTheDocument();
      expect(screen.getByText('ORD-20261122-12345678')).toBeInTheDocument();
      expect(screen.getByText('PAID (Stripe Verified)')).toBeInTheDocument();
      expect(screen.getByText('High Performance Alternator')).toBeInTheDocument();
      expect(screen.getAllByText('$189.99').length).toBeGreaterThan(0);
    });
  });

  it('renders pending status and webhook awaiting notification when payment is UNPAID', async () => {
    vi.mocked(paymentService.getOrderById).mockResolvedValueOnce({
      ...mockPaidOrder,
      paymentStatus: 'UNPAID',
    });

    render(
      <MemoryRouter initialEntries={['/payment/success?orderId=100']}>
        <Providers>
          <PaymentSuccessPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/confirming payment with stripe/i)).toBeInTheDocument();
      expect(screen.getByText(/awaiting asynchronous confirmation from stripe webhooks/i)).toBeInTheDocument();
      expect(screen.getByText('ORD-20261122-12345678')).toBeInTheDocument();
    });
  });

  it('renders payment failure message when payment status is FAILED', async () => {
    vi.mocked(paymentService.getOrderById).mockResolvedValueOnce({
      ...mockPaidOrder,
      paymentStatus: 'FAILED',
    });

    render(
      <MemoryRouter initialEntries={['/payment/success?orderId=100']}>
        <Providers>
          <PaymentSuccessPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/payment unsuccessful/i)).toBeInTheDocument();
      expect(screen.getByText(/return to cart & retry/i)).toBeInTheDocument();
    });
  });
});
