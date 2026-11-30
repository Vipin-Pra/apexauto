import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProductSearch from './ProductSearch';

describe('ProductSearch Component', () => {
  it('renders input with placeholder and handles text entry', async () => {
    const handleChange = vi.fn();
    render(<ProductSearch value="" onChange={handleChange} />);

    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'Brembo' } });

    await waitFor(
      () => {
        expect(handleChange).toHaveBeenCalledWith('Brembo');
      },
      { timeout: 1000 }
    );
  });

  it('renders clear button when value is not empty', () => {
    const handleChange = vi.fn();
    render(<ProductSearch value="Brake" onChange={handleChange} />);

    const clearButton = screen.getByTitle('Clear search');
    expect(clearButton).toBeInTheDocument();

    fireEvent.click(clearButton);
    expect(handleChange).toHaveBeenCalledWith('');
  });
});
