import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import CheckoutPage from './CheckoutPage';
import cartService from '@/features/cart/services/cartService';
import checkoutService from '../services/checkoutService';
import { useAuthStore } from '@/features/authentication/store/authStore';
import ProtectedRoute from '@/components/common/ProtectedRoute';

vi.mock('@/features/cart/services/cartService', () => ({
  default: {
    getCart: vi.fn(),
  },
}));

vi.mock('../services/checkoutService', () => ({
  default: {
    createSession: vi.fn(),
  },
}));

const mockCart = {
  id: 1,
  totalItems: 1,
  subtotal: 189.99,
  items: [
    {
      id: 5,
      productId: 10,
      sku: 'PRD-10',
      productName: 'High Performance Alternator',
      imageUrl: null,
      unitPrice: 189.99,
      quantity: 1,
      itemSubtotal: 189.99,
    },
  ],
};

describe('CheckoutPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'John Doe', email: 'john@example.com', phone: '1234567890', role: 'CUSTOMER' },
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('redirects unauthenticated customers to login', () => {
    useAuthStore.setState({ isAuthenticated: false, user: null });

    render(
      <MemoryRouter initialEntries={['/checkout']}>
        <Providers>
          <Routes>
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<div>Customer Login Required</div>} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText('Customer Login Required')).toBeInTheDocument();
  });

  it('renders empty cart warning when customer has no cart items', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce({
      id: 1,
      totalItems: 0,
      subtotal: 0,
      items: [],
    });

    render(
      <MemoryRouter>
        <Providers>
          <CheckoutPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
      expect(screen.getByText(/explore parts catalog/i)).toBeInTheDocument();
    });
  });

  it('renders order summary and shipping address inputs when cart is populated', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCart);

    render(
      <MemoryRouter>
        <Providers>
          <CheckoutPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('High Performance Alternator')).toBeInTheDocument();
      expect(screen.getByText('Shipping Address')).toBeInTheDocument();
      expect(screen.getAllByText('$189.99').length).toBeGreaterThan(0);
    });
  });

  it('validates mandatory address fields on checkout submission', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCart);

    render(
      <MemoryRouter>
        <Providers>
          <CheckoutPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Shipping Address')).toBeInTheDocument();
    });

    // Clear pre-filled input to trigger validation
    const nameInput = screen.getByPlaceholderText(/Jane Doe/i);
    fireEvent.change(nameInput, { target: { value: '' } });

    const submitBtn = screen.getByRole('button', { name: /place order with stripe/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    });
  });

  it('toggles billing address form when unchecking same-as-shipping', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCart);

    render(
      <MemoryRouter>
        <Providers>
          <CheckoutPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Shipping Address')).toBeInTheDocument();
    });

    const checkbox = screen.getByRole('checkbox', {
      name: /billing address is the same as shipping address/i,
    });
    expect(screen.queryByText('Billing Address')).not.toBeInTheDocument();

    fireEvent.click(checkbox);

    await waitFor(() => {
      expect(screen.getByText('Billing Address')).toBeInTheDocument();
    });
  });

  it('submits valid checkout and initiates Stripe redirection', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCart);
    vi.mocked(checkoutService.createSession).mockResolvedValueOnce({
      orderId: 100,
      orderNumber: 'ORD-20261122-12345678',
      stripeSessionId: 'cs_test_mock_123',
      checkoutUrl: 'https://checkout.stripe.com/pay/cs_test_mock_123',
    });

    render(
      <MemoryRouter>
        <Providers>
          <CheckoutPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('High Performance Alternator')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByPlaceholderText(/123 Performance Motorway/i), {
      target: { value: '456 Engine Way' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Detroit/i), {
      target: { value: 'Detroit' },
    });
    fireEvent.change(screen.getByPlaceholderText(/MI/i), {
      target: { value: 'MI' },
    });
    fireEvent.change(screen.getByPlaceholderText(/48201/i), {
      target: { value: '48201' },
    });
    fireEvent.change(screen.getByPlaceholderText(/United States/i), {
      target: { value: 'United States' },
    });

    const submitBtn = screen.getByRole('button', { name: /place order with stripe/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(checkoutService.createSession).toHaveBeenCalledWith({
        shippingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          streetAddress: '456 Engine Way',
          city: 'Detroit',
          state: 'MI',
          postalCode: '48201',
          country: 'United States',
        },
        billingAddress: {
          fullName: 'John Doe',
          phone: '1234567890',
          streetAddress: '456 Engine Way',
          city: 'Detroit',
          state: 'MI',
          postalCode: '48201',
          country: 'United States',
        },
      });
    });
  });
});
