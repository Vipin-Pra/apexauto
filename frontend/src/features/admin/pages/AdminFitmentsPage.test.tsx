import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import AdminFitmentsPage from './AdminFitmentsPage';
import adminProductService from '../services/adminProductService';
import adminFitmentService from '../services/adminFitmentService';
import vehicleService from '@/features/vehicles/services/vehicleService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/adminProductService', () => ({
  default: {
    getAllProducts: vi.fn(),
  },
}));

vi.mock('../services/adminFitmentService', () => ({
  default: {
    getProductFitments: vi.fn(),
    assignFitment: vi.fn(),
    removeFitment: vi.fn(),
  },
}));

vi.mock('@/features/vehicles/services/vehicleService', () => ({
  default: {
    getYears: vi.fn(),
    getMakes: vi.fn(),
    getModels: vi.fn(),
    getVariants: vi.fn(),
    resolveVehicle: vi.fn(),
  },
}));

const mockProducts = [
  {
    id: 50,
    sku: 'ROT-FR-050',
    name: 'Front Drilled Brake Rotor',
    price: 120.0,
    stockQuantity: 10,
    active: true,
  },
];

const mockFitments = [
  {
    id: 1,
    productId: 50,
    productSku: 'ROT-FR-050',
    productName: 'Front Drilled Brake Rotor',
    vehicleId: 101,
    vehicleSummary: '2022 Ford F-150 Lariat 3.5L V6',
    createdAt: '2026-11-22T10:00:00',
  },
];

describe('Admin Fitment Management', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: { id: 1, fullName: 'Admin User', email: 'admin@apexauto.com', role: 'ADMIN' },
      isInitializing: false,
    });

    vi.mocked(adminProductService.getAllProducts).mockResolvedValue({
      content: mockProducts,
      pageNumber: 0,
      pageSize: 100,
      totalElements: 1,
      totalPages: 1,
      isLast: true,
    });
    vi.mocked(adminFitmentService.getProductFitments).mockResolvedValue(mockFitments);
    vi.mocked(vehicleService.getYears).mockResolvedValue([2022, 2021]);
    vi.mocked(vehicleService.getMakes).mockResolvedValue(['Ford']);
    vi.mocked(vehicleService.getModels).mockResolvedValue(['F-150']);
    vi.mocked(vehicleService.getVariants).mockResolvedValue([
      { id: 1, year: 2022, make: 'Ford', model: 'F-150', submodel: 'Lariat', engine: '3.5L V6' },
    ]);
    vi.mocked(vehicleService.resolveVehicle).mockResolvedValue({
      id: 101,
      year: 2022,
      make: 'Ford',
      model: 'F-150',
      engine: '3.5L V6',
    });
  });

  it('selects product and displays active mapped vehicle fitments', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <AdminFitmentsPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('option', { name: /front drilled brake rotor/i })).toBeInTheDocument();
    });

    const productSelect = screen.getByRole('combobox');
    fireEvent.change(productSelect, { target: { value: '50' } });

    await waitFor(() => {
      expect(screen.getByText('2022 Ford F-150 Lariat 3.5L V6')).toBeInTheDocument();
      expect(screen.getByText('#101')).toBeInTheDocument();
    });
  });

  it('resolves cascading vehicle selection into exact vehicle ID and calls assign fitment', async () => {
    vi.mocked(adminFitmentService.assignFitment).mockResolvedValueOnce({
      id: 2,
      productId: 50,
      productSku: 'ROT-FR-050',
      productName: 'Front Drilled Brake Rotor',
      vehicleId: 101,
      vehicleSummary: '2022 Ford F-150 Lariat 3.5L V6',
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminFitmentsPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('option', { name: /front drilled brake rotor/i })).toBeInTheDocument();
    });

    const productSelect = screen.getByRole('combobox');
    fireEvent.change(productSelect, { target: { value: '50' } });

    await waitFor(() => {
      expect(screen.getByText(/select compatible vehicle variant/i)).toBeInTheDocument();
    });

    // Select Year
    const yearSelect = screen.getByRole('combobox', { name: /year/i });
    fireEvent.change(yearSelect, { target: { value: '2022' } });

    // Select Make
    await waitFor(() => {
      expect(screen.getByRole('combobox', { name: /make/i })).not.toBeDisabled();
    });
    const makeSelect = screen.getByRole('combobox', { name: /make/i });
    fireEvent.change(makeSelect, { target: { value: 'Ford' } });

    // Select Model
    await waitFor(() => {
      expect(screen.getByRole('combobox', { name: /model/i })).not.toBeDisabled();
    });
    const modelSelect = screen.getByRole('combobox', { name: /model/i });
    fireEvent.change(modelSelect, { target: { value: 'F-150' } });

    // Select Variant
    await waitFor(() => {
      expect(screen.getByRole('combobox', { name: /trim \/ engine/i })).not.toBeDisabled();
    });
    const variantSelect = screen.getByRole('combobox', { name: /trim \/ engine/i });
    fireEvent.change(variantSelect, { target: { value: '0' } });

    // Authoritative ID banner rendered
    await waitFor(() => {
      expect(screen.getByText('Database Vehicle ID: #101')).toBeInTheDocument();
    });

    const assignBtn = screen.getByRole('button', { name: /confirm vehicle compatibility/i });
    fireEvent.click(assignBtn);

    await waitFor(() => {
      expect(adminFitmentService.assignFitment).toHaveBeenCalledWith(50, 101);
    });
  });

  it('handles duplicate fitment assignment conflict from backend', async () => {
    vi.mocked(adminFitmentService.assignFitment).mockRejectedValueOnce({
      response: {
        status: 409,
        data: {
          message: 'Fitment relationship already exists between Product 50 and Vehicle 101',
        },
      },
    });

    render(
      <MemoryRouter>
        <Providers>
          <AdminFitmentsPage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('option', { name: /front drilled brake rotor/i })).toBeInTheDocument();
    });

    const productSelect = screen.getByRole('combobox');
    fireEvent.change(productSelect, { target: { value: '50' } });

    await waitFor(() => {
      expect(screen.getByRole('combobox', { name: /year/i })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByRole('combobox', { name: /year/i }), { target: { value: '2022' } });
    await waitFor(() => expect(screen.getByRole('combobox', { name: /make/i })).not.toBeDisabled());
    fireEvent.change(screen.getByRole('combobox', { name: /make/i }), { target: { value: 'Ford' } });
    await waitFor(() => expect(screen.getByRole('combobox', { name: /model/i })).not.toBeDisabled());
    fireEvent.change(screen.getByRole('combobox', { name: /model/i }), { target: { value: 'F-150' } });
    await waitFor(() => expect(screen.getByRole('combobox', { name: /trim \/ engine/i })).not.toBeDisabled());
    fireEvent.change(screen.getByRole('combobox', { name: /trim \/ engine/i }), { target: { value: '0' } });

    await waitFor(() => {
      expect(screen.getByText('Database Vehicle ID: #101')).toBeInTheDocument();
    });

    const assignBtn = screen.getByRole('button', { name: /confirm vehicle compatibility/i });
    fireEvent.click(assignBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/fitment relationship already exists between product 50 and vehicle 101/i)
      ).toBeInTheDocument();
    });
  });
});
