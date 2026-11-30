import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import ShopPage from './ShopPage';
import useVehicleStore from '@/store/vehicleStore';
import productService from '@/features/products/services/productService';

vi.mock('@/features/products/services/productService', () => ({
  default: {
    getProducts: vi.fn().mockResolvedValue({
      content: [
        {
          id: 1,
          sku: 'SKU-001',
          name: 'General Brake Rotor',
          price: 49.99,
          stockQuantity: 10,
          category: 'Brakes',
          brand: 'Bosch',
          active: true,
        },
      ],
      pageNumber: 0,
      pageSize: 12,
      totalElements: 1,
      totalPages: 1,
      isLast: true,
    }),
    getProductsByFitment: vi.fn().mockResolvedValue({
      content: [
        {
          id: 2,
          sku: 'SKU-002',
          name: 'Civic Specific Brake Pad',
          price: 59.99,
          stockQuantity: 8,
          category: 'Brakes',
          brand: 'Brembo',
          active: true,
        },
      ],
      pageNumber: 0,
      pageSize: 12,
      totalElements: 1,
      totalPages: 1,
      isLast: true,
    }),
    checkCompatibility: vi.fn().mockResolvedValue({ productId: 1, vehicleId: 1, compatible: true }),
    getCompatibleVehicles: vi.fn().mockResolvedValue([]),
    getProductById: vi.fn().mockResolvedValue({}),
  },
}));

describe('ShopPage', () => {
  beforeEach(() => {
    useVehicleStore.getState().clearVehicle();
    vi.clearAllMocks();
  });

  it('renders general catalog when no vehicle is selected', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <ShopPage />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Automotive Spare Parts Catalog/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(productService.getProducts).toHaveBeenCalled();
      expect(screen.getByText('General Brake Rotor')).toBeInTheDocument();
    });
  });

  it('filters by vehicle fitment when a vehicle is selected in store', async () => {
    useVehicleStore.getState().setSelectedVehicle({
      id: 5,
      year: 2020,
      make: 'Honda',
      model: 'Civic',
    });

    render(
      <MemoryRouter>
        <Providers>
          <ShopPage />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Compatible Parts for 2020 Honda Civic/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(productService.getProductsByFitment).toHaveBeenCalled();
      expect(screen.getByText('Civic Specific Brake Pad')).toBeInTheDocument();
    });
  });
});
