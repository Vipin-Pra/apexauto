import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import Navbar from './Navbar';
import useVehicleStore from '@/store/vehicleStore';

describe('Navbar Component', () => {
  beforeEach(() => {
    useVehicleStore.getState().clearVehicle();
  });

  it('renders brand logo and default My Garage state', () => {
    render(
      <MemoryRouter>
        <Providers>
          <Navbar />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Apex/i)).toBeInTheDocument();
    expect(screen.getByText(/Select Vehicle/i)).toBeInTheDocument();
  });

  it('displays the selected vehicle badge when a vehicle is active', () => {
    useVehicleStore.getState().setSelectedVehicle({
      id: 99,
      year: 2022,
      make: 'Toyota',
      model: 'Camry',
    });

    render(
      <MemoryRouter>
        <Providers>
          <Navbar />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Fits Your Vehicle/i)).toBeInTheDocument();
    expect(screen.getByText(/2022 Toyota Camry/i)).toBeInTheDocument();
  });
});
