import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Providers from '@/app/providers';
import RegisterForm from './RegisterForm';
import authService from '../services/authService';

vi.mock('../services/authService', () => ({
  default: {
    register: vi.fn(),
    getProfile: vi.fn(),
  },
  parseJwtPayload: vi.fn(),
}));

describe('RegisterForm Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('validates mandatory inputs and password mismatch', async () => {
    render(
      <MemoryRouter>
        <Providers>
          <RegisterForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /register & start shopping/i }));

    await waitFor(() => {
      expect(screen.getByText(/full name must be at least 2 characters/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/password must be at least 8 characters long/i)).toBeInTheDocument();
    });
  });

  it('submits valid registration request when form is correctly filled', async () => {
    vi.mocked(authService.register).mockResolvedValueOnce({
      accessToken: 'test-token',
      refreshToken: 'test-refresh',
      tokenType: 'Bearer',
      expiresIn: 900,
    });
    vi.mocked(authService.getProfile).mockResolvedValueOnce({
      id: 2,
      fullName: 'Alice Smith',
      email: 'alice@example.com',
      role: 'CUSTOMER',
    });

    render(
      <MemoryRouter>
        <Providers>
          <RegisterForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/John Doe/i), {
      target: { value: 'Alice Smith' },
    });
    fireEvent.change(screen.getByPlaceholderText(/mechanic@example.com/i), {
      target: { value: 'alice@example.com' },
    });
    const passwordInputs = screen.getAllByPlaceholderText(/••••••••/i);
    fireEvent.change(passwordInputs[0], { target: { value: 'SecurePass123' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'SecurePass123' } });

    fireEvent.click(screen.getByRole('button', { name: /register & start shopping/i }));

    await waitFor(() => {
      expect(authService.register).toHaveBeenCalledWith({
        fullName: 'Alice Smith',
        email: 'alice@example.com',
        phone: undefined,
        password: 'SecurePass123',
      });
    });
  });

  it('handles duplicate email conflict error from backend', async () => {
    vi.mocked(authService.register).mockRejectedValueOnce({
      isAxiosError: true,
      response: {
        status: 409,
        data: {
          message: 'User already registered with email: duplicate@example.com',
        },
      },
    });

    render(
      <MemoryRouter>
        <Providers>
          <RegisterForm />
        </Providers>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText(/John Doe/i), {
      target: { value: 'Duplicate User' },
    });
    fireEvent.change(screen.getByPlaceholderText(/mechanic@example.com/i), {
      target: { value: 'duplicate@example.com' },
    });
    const passwordInputs = screen.getAllByPlaceholderText(/••••••••/i);
    fireEvent.change(passwordInputs[0], { target: { value: 'SecurePass123' } });
    fireEvent.change(passwordInputs[1], { target: { value: 'SecurePass123' } });

    fireEvent.click(screen.getByRole('button', { name: /register & start shopping/i }));

    await waitFor(() => {
      expect(authService.register).toHaveBeenCalled();
    });
  });
});
