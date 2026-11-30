import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import VehicleSelector from './VehicleSelector';
import useVehicleStore from '@/store/vehicleStore';
import vehicleService from '../services/vehicleService';

vi.mock('../services/vehicleService', () => ({
  default: {
    getYears: vi.fn().mockResolvedValue([2024, 2023, 2020]),
    getMakes: vi.fn().mockResolvedValue(['Honda', 'Ford']),
    getModels: vi.fn().mockResolvedValue(['Civic', 'Accord']),
    getVariants: vi.fn().mockResolvedValue([
      { id: 1, year: 2020, make: 'Honda', model: 'Civic', submodel: 'EX', engine: '1.5L Turbo' },
      { id: 2, year: 2020, make: 'Honda', model: 'Civic', submodel: 'LX', engine: '2.0L' },
    ]),
    resolveVehicle: vi.fn().mockResolvedValue({
      id: 1,
      year: 2020,
      make: 'Honda',
      model: 'Civic',
      submodel: 'EX',
      engine: '1.5L Turbo',
    }),
  },
}));

describe('VehicleSelector Component', () => {
  beforeEach(() => {
    useVehicleStore.getState().clearVehicle();
    vi.clearAllMocks();
  });

  it('renders all 5 dropdown headers and initial disabled states', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <VehicleSelector />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/1\. Year/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. Make/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. Model/i)).toBeInTheDocument();
    expect(screen.getByText(/4\. Submodel/i)).toBeInTheDocument();
    expect(screen.getByText(/5\. Engine/i)).toBeInTheDocument();

    const selects = screen.getAllByRole('combobox');
    expect(selects[0]).not.toBeDisabled(); // Year select
    expect(selects[1]).toBeDisabled();     // Make select disabled until year
    expect(selects[2]).toBeDisabled();     // Model select disabled
  });

  it('loads years and enables Make dropdown when a year is selected', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <VehicleSelector />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('2020')).toBeInTheDocument();
    });

    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: '2020' } });

    await waitFor(() => {
      expect(vehicleService.getMakes).toHaveBeenCalledWith(2020);
      expect(selects[1]).not.toBeDisabled();
    });
  });

  it('renders active vehicle banner when a vehicle is selected in store', () => {
    useVehicleStore.getState().setSelectedVehicle({
      id: 1,
      year: 2020,
      make: 'Honda',
      model: 'Civic',
      submodel: 'EX',
      engine: '1.5L Turbo',
    });

    render(
      <MemoryRouter>
        <Providers>
          <VehicleSelector />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Guaranteed Fitment Active/i)).toBeInTheDocument();
    expect(screen.getByText(/2020 Honda Civic/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /change vehicle/i })).toBeInTheDocument();
  });
});
