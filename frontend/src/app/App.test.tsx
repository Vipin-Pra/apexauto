import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Providers from '@/app/providers';
import App from '@/app/App';

describe('App Root Layout & Navigation', () => {
  it('renders the brand title and navigation links', () => {
    render(
      <Providers>
        <App />
      </Providers>
    );

    expect(screen.getAllByText(/Apex/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Find the/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Select Your Vehicle/i).length).toBeGreaterThan(0);
  });
});
