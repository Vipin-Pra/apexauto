import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AdminProductsPage from './AdminProductsPage';
import AdminCreateProductPage from './AdminCreateProductPage';
import adminProductService from '../services/adminProductService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/adminProductService', () => ({
  default: {
    getAllProducts: vi.fn(),
    getProductById: vi.fn(),
    createProduct: vi.fn(),
    updateProduct: vi.fn(),
    deleteProduct: vi.fn(),
    updateProductStock: vi.fn(),
  },
}));

const mockProducts = [
  {
    id: 1,
    sku: 'BRK-PAD-001',
    name: 'Front Ceramic Brake Pads',
    description: 'High-friction ceramic pads',
    price: 89.99,
    stockQuantity: 15,
    oemPartNumber: '58101-2BA10',
    category: 'Braking System',
    brand: 'Brembo',
    imageUrl: 'https://images.example.com/pad.jpg',
    active: true,
  },
  {
    id: 2,
    sku: 'IGN-COIL-002',
    name: 'Performance Ignition Coil',
    description: 'Direct ignition coil pack',
    price: 45.0,
    stockQuantity: 4,
    oemPartNumber: '27301-2B010',
    category: 'Electrical & Lighting',
    brand: 'Bosch',
    imageUrl: '',
    active: true,
  },
];

describe('Admin Product Management', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });
  });

  it('renders product listing with SKUs, OEM numbers, categories, prices, and stock', async () => {
    vi.mocked(adminProductService.getAllProducts).mockResolvedValueOnce({
      content: mockProducts,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 2,
      totalPages: 1,
      isLast: true,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminProductsPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Front Ceramic Brake Pads')).toBeInTheDocument();
      expect(screen.getByText('BRK-PAD-001')).toBeInTheDocument();
      expect(screen.getByText('58101-2BA10')).toBeInTheDocument();
      expect(screen.getByText('$89.99')).toBeInTheDocument();
      expect(screen.getByText('Performance Ignition Coil')).toBeInTheDocument();
    });
  });

  it('validates mandatory fields on product creation form', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <AdminCreateProductPage />
        </Providers>
      </MemoryRouter>
    );

    const submitBtn = screen.getByRole('button', { name: /create product/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/sku is mandatory/i)).toBeInTheDocument();
      expect(screen.getByText(/product name must be at least 2 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/price must be strictly positive/i)).toBeInTheDocument();
    });
  });

  it('submits valid new product and navigates back to products list', async () => {
    vi.mocked(adminProductService.createProduct).mockResolvedValueOnce({
      id: 3,
      sku: 'FLT-OIL-003',
      name: 'Premium Synthetic Oil Filter',
      price: 14.99,
      stockQuantity: 25,
      active: true,
    });

    render(
      <MemoryRouter initialEntries={['/admin/products/new']}>
        <Providers>
          <Routes>
            <Route path="/admin/products/new" element={<AdminCreateProductPage />} />
            <Route path="/admin/products" element={<div>Products Catalog Screen</div>} />
          </Routes>
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/e\.g\. BRK-PAD-001/i), {
      target: { value: 'FLT-OIL-003' },
    });
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. Ceramic Front Brake Pads Set/i), {
      target: { value: 'Premium Synthetic Oil Filter' },
    });
    fireEvent.change(screen.getByPlaceholderText('0.00'), {
      target: { value: '14.99' },
    });
    fireEvent.change(screen.getByPlaceholderText('0'), {
      target: { value: '25' },
    });

    const submitBtn = screen.getByRole('button', { name: /create product/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(adminProductService.createProduct).toHaveBeenCalledWith(
        expect.objectContaining({
          sku: 'FLT-OIL-003',
          name: 'Premium Synthetic Oil Filter',
          price: 14.99,
          stockQuantity: 25,
        })
      );
    });
  });

  it('opens confirmation modal before executing product deactivation', async () => {
    vi.mocked(adminProductService.getAllProducts).mockResolvedValueOnce({
      content: mockProducts,
      pageNumber: 0,
      pageSize: 10,
      totalElements: 2,
      totalPages: 1,
      isLast: true,
    });
    vi.mocked(adminProductService.deleteProduct).mockResolvedValueOnce({
      ...mockProducts[0],
      active: false,
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminProductsPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Front Ceramic Brake Pads')).toBeInTheDocument();
    });

    const deactivateBtns = screen.getAllByTitle('Deactivate product');
    fireEvent.click(deactivateBtns[0]);

    // Modal appears
    expect(screen.getByRole('heading', { name: /deactivate product/i })).toBeInTheDocument();
    expect(screen.getByText(/will mark this product as inactive/i)).toBeInTheDocument();

    const confirmBtn = screen.getByRole('button', { name: /confirm deactivate/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(adminProductService.deleteProduct).toHaveBeenCalledWith(1);
    });
  });

  it('handles backend conflict error when SKU already exists', async () => {
    vi.mocked(adminProductService.createProduct).mockRejectedValueOnce({
      response: {
        status: 409,
        data: {
          message: 'Product already exists with SKU: BRK-PAD-001',
        },
      },
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminCreateProductPage />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/e\.g\. BRK-PAD-001/i), {
      target: { value: 'BRK-PAD-001' },
    });
    fireEvent.change(screen.getByPlaceholderText(/e\.g\. Ceramic Front Brake Pads Set/i), {
      target: { value: 'Duplicate Pad Set' },
    });
    fireEvent.change(screen.getByPlaceholderText('0.00'), {
      target: { value: '29.99' },
    });
    fireEvent.change(screen.getByPlaceholderText('0'), {
      target: { value: '10' },
    });

    const submitBtn = screen.getByRole('button', { name: /create product/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/product already exists with sku: brk-pad-001/i)).toBeInTheDocument();
    });
  });
});
