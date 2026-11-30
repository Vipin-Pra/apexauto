import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Providers from '@/app/providers';
import ProductDetailsPage from './ProductDetailsPage';
import productService from '@/features/products/services/productService';

vi.mock('@/features/products/services/productService', () => ({
  default: {
    getProductById: vi.fn().mockResolvedValue({
      id: 10,
      sku: 'PRD-10',
      name: 'High Performance Alternator',
      description: 'Heavy duty 160A high output alternator.',
      price: 189.99,
      stockQuantity: 5,
      oemPartNumber: 'OEM-ALT-160',
      category: 'Electrical',
      brand: 'Denso',
      active: true,
    }),
    getCompatibleVehicles: vi.fn().mockResolvedValue([
      {
        id: 1,
        productId: 10,
        productSku: 'PRD-10',
        productName: 'High Performance Alternator',
        vehicleId: 20,
        vehicleSummary: '2020 Honda Accord EX 2.0L',
      },
    ]),
    checkCompatibility: vi.fn().mockResolvedValue({ productId: 10, vehicleId: 20, compatible: true }),
  },
}));

describe('ProductDetailsPage', () => {
  it('renders product specifications, price, and compatible vehicles list', async () => {
    render(
      <MemoryRouter initialEntries={['/products/10']}>
        <Providers>
          <Routes>
            <Route path="/products/:id" element={<ProductDetailsPage />} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/High Performance Alternator/i).length).toBeGreaterThan(0);
      expect(screen.getByText('$189.99')).toBeInTheDocument();
      expect(screen.getByText(/SKU:/i)).toBeInTheDocument();
      expect(screen.getAllByText('PRD-10').length).toBeGreaterThan(0);
      expect(screen.getByText(/Heavy duty 160A high output alternator/i)).toBeInTheDocument();
      expect(screen.getByText('2020 Honda Accord EX 2.0L')).toBeInTheDocument();
    });
  });
});
