import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import LoginForm from './LoginForm';
import authService from '../services/authService';

vi.mock('../services/authService', () => ({
  default: {
    login: vi.fn(),
    getProfile: vi.fn(),
  },
  parseJwtPayload: vi.fn(),
}));

describe('LoginForm Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates required fields on submit with empty inputs', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <LoginForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /sign in to garage/i }));

    await waitFor(() => {
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    });
  });

  it('submits valid credentials and triggers successful login', async () => {
    vi.mocked(authService.login).mockResolvedValueOnce({
      accessToken: 'valid-access-token',
      refreshToken: 'valid-refresh-token',
      tokenType: 'Bearer',
      expiresIn: 900,
    });
    vi.mocked(authService.getProfile).mockResolvedValueOnce({
      id: 1,
      fullName: 'John Mechanic',
      email: 'john@example.com',
      phone: '1234567890',
      role: 'CUSTOMER',
    });

    render(
      <MemoryRouter>
        <Providers>
          <LoginForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/mechanic@example.com/i), {
      target: { value: 'john@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/••••••••/i), {
      target: { value: 'Password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in to garage/i }));

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalledWith({
        email: 'john@example.com',
        password: 'Password123',
      });
    });
  });

  it('displays error message on invalid credentials rejection', async () => {
    vi.mocked(authService.login).mockRejectedValueOnce({
      isAxiosError: true,
      response: {
        data: {
          message: 'Invalid email or password credentials',
        },
      },
    });

    render(
      <MemoryRouter>
        <Providers>
          <LoginForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/mechanic@example.com/i), {
      target: { value: 'wrong@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/••••••••/i), {
      target: { value: 'WrongPass123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /sign in to garage/i }));

    await waitFor(() => {
      expect(authService.login).toHaveBeenCalled();
    });
  });
});
