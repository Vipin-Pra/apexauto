import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AdminInventoryPage from './AdminInventoryPage';
import inventoryService from '../services/inventoryService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/inventoryService', () => ({
  default: {
    getInventory: vi.fn(),
    updateStock: vi.fn(),
  },
}));

const mockInventoryItems = [
  {
    id: 10,
    sku: 'ALT-100A-001',
    name: '100A Alternator Assembly',
    price: 199.99,
    stockQuantity: 2, // Low stock
    active: true,
  },
  {
    id: 11,
    sku: 'STR-MOTOR-002',
    name: 'Heavy Duty Starter Motor',
    price: 149.99,
    stockQuantity: 0, // Out of stock
    active: true,
  },
  {
    id: 12,
    sku: 'SPK-PLUG-003',
    name: 'Iridium Spark Plug Set',
    price: 39.99,
    stockQuantity: 45, // Adequate
    active: true,
  },
];

describe('Admin Inventory Management', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });
  });

  it('renders inventory listing with on-hand quantities and stock condition badges', async () => {
    vi.mocked(inventoryService.getInventory).mockResolvedValue({
      content: mockInventoryItems,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 3,
      totalPages: 1,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminInventoryPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('100A Alternator Assembly')).toBeInTheDocument();
      expect(screen.getByText('Low Stock (2)')).toBeInTheDocument();
      expect(screen.getAllByText('Out of Stock (0)').length).toBeGreaterThan(0);
      expect(screen.getByText('Adequate (45)')).toBeInTheDocument();
    });
  });

  it('allows stock level adjustment through modal form and invokes backend patch', async () => {
    vi.mocked(inventoryService.getInventory).mockResolvedValue({
      content: mockInventoryItems,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 3,
      totalPages: 1,
      isLast: true,
    });
    vi.mocked(inventoryService.updateStock).mockResolvedValueOnce({
      ...mockInventoryItems[0],
      stockQuantity: 20,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminInventoryPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('100A Alternator Assembly')).toBeInTheDocument();
    });

    const updateBtns = screen.getAllByRole('button', { name: /update stock/i });
    fireEvent.click(updateBtns[0]);

    // Modal appears
    expect(screen.getByRole('heading', { name: /adjust stock level/i })).toBeInTheDocument();

    const stockInput = screen.getByRole('spinbutton');
    fireEvent.change(stockInput, { target: { value: '20' } });

    const saveBtn = screen.getByRole('button', { name: /save adjustment/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(inventoryService.updateStock).toHaveBeenCalledWith(10, 20);
    });
  });

  it('validates against negative stock adjustments', async () => {
    vi.mocked(inventoryService.getInventory).mockResolvedValue({
      content: mockInventoryItems,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 3,
      totalPages: 1,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminInventoryPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('100A Alternator Assembly')).toBeInTheDocument();
    });

    const updateBtns = screen.getAllByRole('button', { name: /update stock/i });
    fireEvent.click(updateBtns[0]);

    const stockInput = screen.getByRole('spinbutton');
    fireEvent.change(stockInput, { target: { value: '-5' } });

    const saveBtn = screen.getByRole('button', { name: /save adjustment/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(screen.getByText(/stock quantity cannot be negative/i)).toBeInTheDocument();
      expect(inventoryService.updateStock).not.toHaveBeenCalled();
    });
  });
});
