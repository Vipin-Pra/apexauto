import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PaymentCancelPage from './PaymentCancelPage';

describe('PaymentCancelPage Component', () => {
  it('renders cancellation notice and cart return CTA', () => {
    render(
      <MemoryRouter>
        <PaymentCancelPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/checkout cancelled/i)).toBeInTheDocument();
    expect(screen.getByText(/no charges were made to your payment method/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return to cart/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /continue shopping/i })).toBeInTheDocument();
  });
});
