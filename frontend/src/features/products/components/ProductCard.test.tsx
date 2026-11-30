import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import ProductCard from './ProductCard';
import { ProductSummary } from '../types/product';

const mockProduct: ProductSummary = {
  id: 101,
  sku: 'BRK-BREM-001',
  name: 'Brembo Ceramic Front Brake Pads',
  price: 64.99,
  stockQuantity: 15,
  oemPartNumber: 'OEM-BRK-100',
  category: 'Brakes',
  brand: 'Brembo',
  imageUrl: 'https://example.com/pads.jpg',
  active: true,
};

describe('ProductCard Component', () => {
  it('renders product details correctly', () => {
    render(
      <MemoryRouter>
        <Providers>
          <ProductCard product={mockProduct} />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText('Brembo Ceramic Front Brake Pads')).toBeInTheDocument();
    expect(screen.getAllByText(/Brembo/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/SKU: BRK-BREM-001/i)).toBeInTheDocument();
    expect(screen.getByText(/OEM: OEM-BRK-100/i)).toBeInTheDocument();
    expect(screen.getByText('$64.99')).toBeInTheDocument();
    expect(screen.getByText(/In Stock \(15\)/i)).toBeInTheDocument();
  });

  it('renders out of stock badge when stock is 0', () => {
    const outOfStockProduct = { ...mockProduct, stockQuantity: 0 };
    render(
      <MemoryRouter>
        <Providers>
          <ProductCard product={outOfStockProduct} />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText('Out of Stock')).toBeInTheDocument();
  });
});
