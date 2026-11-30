import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductFilters from './ProductFilters';

describe('ProductFilters Component', () => {
  it('renders category and brand options and responds to clicks', () => {
    const handleCategoryChange = vi.fn();
    const handleBrandChange = vi.fn();
    const handleClearAll = vi.fn();

    render(
      <ProductFilters
        selectedCategory="Brakes"
        onCategoryChange={handleCategoryChange}
        selectedBrand={undefined}
        onBrandChange={handleBrandChange}
        onPriceChange={vi.fn()}
        onInStockChange={vi.fn()}
        onClearAll={handleClearAll}
        hasActiveFilters={true}
      />
    );

    expect(screen.getByText('Brakes')).toBeInTheDocument();
    expect(screen.getByText('Engine')).toBeInTheDocument();
    expect(screen.getByText('Brembo')).toBeInTheDocument();

    const engineButton = screen.getByText('Engine');
    fireEvent.click(engineButton);
    expect(handleCategoryChange).toHaveBeenCalledWith('Engine');

    const resetButton = screen.getByText('Reset All');
    fireEvent.click(resetButton);
    expect(handleClearAll).toHaveBeenCalled();
  });
});
