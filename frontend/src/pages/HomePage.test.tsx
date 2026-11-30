import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import HomePage from './HomePage';

vi.mock('@/features/vehicles/services/vehicleService', () => ({
  default: {
    getYears: vi.fn().mockResolvedValue([2024, 2023, 2020]),
    getMakes: vi.fn().mockResolvedValue([]),
    getModels: vi.fn().mockResolvedValue([]),
    getVariants: vi.fn().mockResolvedValue([]),
    resolveVehicle: vi.fn().mockResolvedValue({}),
  },
}));

describe('HomePage', () => {
  it('renders hero headline, popular categories, and value propositions', () => {
    render(
      <MemoryRouter>
        <Providers>
          <HomePage />
        </Providers>
      </MemoryRouter>
    );

    expect(screen.getByText(/Find the/i)).toBeInTheDocument();
    expect(screen.getByText(/Right Parts/i)).toBeInTheDocument();
    expect(screen.getByText(/Popular Automotive Categories/i)).toBeInTheDocument();
    expect(screen.getByText(/Engine Parts/i)).toBeInTheDocument();
    expect(screen.getByText(/Brake Systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Why Shop Spare Parts With Us\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Precision Vehicle Compatibility/i)).toBeInTheDocument();
  });
});
