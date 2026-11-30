import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers, { queryClient } from '@/app/providers';
import ProfilePage from './ProfilePage';
import profileService from '../services/profileService';
import { useAuthStore } from '@/features/authentication/store/authStore';

vi.mock('../services/profileService', () => ({
  default: {
    getProfile: vi.fn(),
    updateProfile: vi.fn(),
  },
}));

const mockProfile = {
  id: 1,
  fullName: 'John Mechanic',
  email: 'john@apexauto.com',
  phone: '+1 555 123 4567',
  role: 'CUSTOMER' as const,
};

describe('ProfilePage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    useAuthStore.setState({
      isAuthenticated: true,
      user: mockProfile,
      accessToken: 'valid-token',
      isInitializing: false,
    });
  });

  it('retrieves and displays customer profile details', async () => {
    vi.mocked(profileService.getProfile).mockResolvedValueOnce(mockProfile);

    render(
      <MemoryRouter>
        <Providers>
          <ProfilePage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText('John Mechanic').length).toBeGreaterThan(0);
      expect(screen.getAllByText('john@apexauto.com').length).toBeGreaterThan(0);
      expect(screen.getByText('+1 555 123 4567')).toBeInTheDocument();
    });
  });

  it('updates profile successfully when submitting modified full name and phone', async () => {
    vi.mocked(profileService.getProfile).mockResolvedValueOnce(mockProfile);
    vi.mocked(profileService.updateProfile).mockResolvedValueOnce({
      ...mockProfile,
      fullName: 'Johnathan Tech',
      phone: '+1 555 999 0000',
    });

    render(
      <MemoryRouter>
        <Providers>
          <ProfilePage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText('John Mechanic').length).toBeGreaterThan(0);
    });

    const nameInput = screen.getByPlaceholderText('Full Name');
    fireEvent.change(nameInput, { target: { value: 'Johnathan Tech' } });

    const phoneInput = screen.getByPlaceholderText('+1 (555) 234-5678');
    fireEvent.change(phoneInput, { target: { value: '+1 555 999 0000' } });

    const saveBtn = screen.getByRole('button', { name: /save changes/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(profileService.updateProfile).toHaveBeenCalledWith({
        fullName: 'Johnathan Tech',
        phone: '+1 555 999 0000',
      });
    });
  });

  it('validates mandatory full name length on submit', async () => {
    vi.mocked(profileService.getProfile).mockResolvedValueOnce(mockProfile);

    render(
      <MemoryRouter>
        <Providers>
          <ProfilePage />
        </Providers>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText('John Mechanic').length).toBeGreaterThan(0);
    });

    const nameInput = screen.getByPlaceholderText('Full Name');
    fireEvent.change(nameInput, { target: { value: 'J' } });

    const saveBtn = screen.getByRole('button', { name: /save changes/i });
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(screen.getByText(/full name must be at least 2 characters/i)).toBeInTheDocument();
    });
  });
});
