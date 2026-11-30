import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import CartPage from '../pages/CartPage';
import cartService from '../services/cartService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/cartService', () => ({
  default: {
    getCart: vi.fn(),
    addItem: vi.fn(),
    updateItemQuantity: vi.fn(),
    removeItem: vi.fn(),
    clearCart: vi.fn(),
  },
}));

const mockCartData = {
  id: 1,
  totalItems: 2,
  subtotal: 129.98,
  items: [
    {
      id: 10,
      productId: 101,
      sku: 'BRK-BREM-001',
      productName: 'Brembo Front Brake Pads',
      imageUrl: null,
      unitPrice: 64.99,
      quantity: 2,
      itemSubtotal: 129.98,
    },
  ],
};

describe('CartPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Test User', email: 'test@example.com', role: 'CUSTOMER' },
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('renders cart items, unit price, quantity, and server calculated subtotal', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCartData);

    render(
      <MemoryRouter>
        <Providers>
          <CartPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Brembo Front Brake Pads')).toBeInTheDocument();
      expect(screen.getByText(/BRK-BREM-001/i)).toBeInTheDocument();
      expect(screen.getAllByText('$129.98').length).toBeGreaterThan(0);
    });
  });

  it('calls updateItemQuantity when increasing quantity', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCartData);
    vi.mocked(cartService.updateItemQuantity).mockResolvedValueOnce({
      ...mockCartData,
      totalItems: 3,
      subtotal: 194.97,
      items: [{ ...mockCartData.items[0], quantity: 3, itemSubtotal: 194.97 }],
    });

    render(
      <MemoryRouter>
        <Providers>
          <CartPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Brembo Front Brake Pads')).toBeInTheDocument();
    });

    const increaseBtn = screen.getByLabelText(/increase quantity/i);
    fireEvent.click(increaseBtn);

    await waitFor(() => {
      expect(cartService.updateItemQuantity).toHaveBeenCalledWith(10, { quantity: 3 });
    });
  });

  it('calls removeItem when clicking trash button', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce(mockCartData);
    vi.mocked(cartService.removeItem).mockResolvedValueOnce({
      id: 1,
      totalItems: 0,
      subtotal: 0,
      items: [],
    });

    render(
      <MemoryRouter>
        <Providers>
          <CartPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Brembo Front Brake Pads')).toBeInTheDocument();
    });

    const removeBtn = screen.getByLabelText(/remove item/i);
    fireEvent.click(removeBtn);

    await waitFor(() => {
      expect(cartService.removeItem).toHaveBeenCalledWith(10);
    });
  });

  it('renders empty cart state when cart has no items', async () => {
    vi.mocked(cartService.getCart).mockResolvedValueOnce({
      id: 1,
      totalItems: 0,
      subtotal: 0,
      items: [],
    });

    render(
      <MemoryRouter>
        <Providers>
          <CartPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/your shopping cart is empty/i)).toBeInTheDocument();
    });
  });
});
