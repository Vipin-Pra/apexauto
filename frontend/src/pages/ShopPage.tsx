import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Wrench, SlidersHorizontal, X } from 'lucide-react';
import useVehicleStore from '@/store/vehicleStore';
import { useProducts } from '@/features/products/hooks/useProducts';
import ProductGrid from '@/features/products/components/ProductGrid';
import ProductFilters from '@/features/products/components/ProductFilters';
import ProductSearch from '@/features/products/components/ProductSearch';
import ProductSort from '@/features/products/components/ProductSort';
import ProductPagination from '@/features/products/components/ProductPagination';
import SelectedVehicleBanner from '@/features/vehicles/components/SelectedVehicleBanner';
import { ProductFilterParams } from '@/features/products/types/product';
import { getErrorMessage } from '@/services/api';

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedVehicle } = useVehicleStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state from URL parameters
  const query = searchParams.get('query') || '';
  const category = searchParams.get('category') || undefined;
  const brand = searchParams.get('brand') || undefined;
  const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
  const inStockOnly = searchParams.get('inStock') === 'true';
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 0;
  const sortBy = (searchParams.get('sortBy') as 'id' | 'price' | 'name' | 'createdAt') || 'id';
  const sortDirection = (searchParams.get('sortDirection') as 'asc' | 'desc') || 'asc';

  // Construct typed filter params
  const filterParams: ProductFilterParams = useMemo(
    () => ({
      query: query || undefined,
      category,
      brand,
      minPrice,
      maxPrice,
      inStockOnly,
      vehicleId: selectedVehicle?.id,
      page,
      size: 12,
      sortBy,
      sortDirection,
    }),
    [query, category, brand, minPrice, maxPrice, inStockOnly, selectedVehicle, page, sortBy, sortDirection]
  );

  const { data: pageData, isLoading, isError, error, refetch } = useProducts(filterParams);

  // Helper to update specific search params while resetting page to 0
  const updateParams = (updates: Record<string, string | number | boolean | undefined>) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([key, val]) => {
        if (val === undefined || val === '' || val === false) {
          next.delete(key);
        } else {
          next.set(key, String(val));
        }
      });
      // Reset page to 0 on filter or search changes
      if (!('page' in updates)) {
        next.delete('page');
      }
      return next;
    });
  };

  const handleSearchChange = (newQuery: string) => {
    updateParams({ query: newQuery });
  };

  const handleCategoryChange = (newCategory: string | undefined) => {
    updateParams({ category: newCategory });
  };

  const handleBrandChange = (newBrand: string | undefined) => {
    updateParams({ brand: newBrand });
  };

  const handlePriceChange = (min?: number, max?: number) => {
    updateParams({ minPrice: min, maxPrice: max });
  };

  const handleInStockChange = (inStock: boolean) => {
    updateParams({ inStock });
  };

  const handleSortChange = (newSortBy: 'id' | 'price' | 'name' | 'createdAt', newSortDirection: 'asc' | 'desc') => {
    updateParams({ sortBy: newSortBy, sortDirection: newSortDirection });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (newPage === 0) {
        next.delete('page');
      } else {
        next.set('page', String(newPage));
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAllFilters = () => {
    setSearchParams((prev) => {
      const next = new URLSearchParams();
      // Keep search query if any
      const currentQuery = prev.get('query');
      if (currentQuery) next.set('query', currentQuery);
      return next;
    });
  };

  const hasActiveFilters = Boolean(category || brand || minPrice || maxPrice || inStockOnly);

  // Client-side brand/price filtering if backend mock/controller doesn't handle all custom dimensions
  const filteredProducts = useMemo(() => {
    if (!pageData?.content) return [];
    let list = pageData.content;
    if (brand) {
      list = list.filter((p) => p.brand?.toLowerCase() === brand.toLowerCase());
    }
    if (minPrice !== undefined) {
      list = list.filter((p) => Number(p.price) >= minPrice);
    }
    if (maxPrice !== undefined) {
      list = list.filter((p) => Number(p.price) <= maxPrice);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.stockQuantity > 0);
    }
    return list;
  }, [pageData, brand, minPrice, maxPrice, inStockOnly]);

  return (
    <div className="space-y-6">
      {/* Selected Vehicle Banner at Top of Shop */}
      {selectedVehicle && (
        <SelectedVehicleBanner />
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
            <Wrench className="w-6 h-6 text-amber-500" />
            <span>
              {selectedVehicle
                ? `Compatible Parts for ${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`
                : 'Automotive Spare Parts Catalog'}
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {selectedVehicle
              ? 'Showing only parts guaranteed to fit your vehicle through our fitment verification engine.'
              : 'Browse our complete catalog of OEM and certified aftermarket automotive replacement parts.'}
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="lg:hidden btn-secondary self-start sm:self-auto text-xs py-2 px-3 flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4 text-amber-500" />
          <span>Filters {hasActiveFilters && '(Active)'}</span>
        </button>
      </div>

      {/* Main Grid: Sidebar Filters + Products */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-28">
            <ProductFilters
              selectedCategory={category}
              onCategoryChange={handleCategoryChange}
              selectedBrand={brand}
              onBrandChange={handleBrandChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              inStockOnly={inStockOnly}
              onInStockChange={handleInStockChange}
              onClearAll={handleClearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        </aside>

        {/* Mobile Drawer Filter Dialog */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <div className="relative ml-auto w-full max-w-xs bg-slate-900 border-l border-slate-800 p-6 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="font-bold text-white text-sm">Filters</span>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ProductFilters
                selectedCategory={category}
                onCategoryChange={(c) => {
                  handleCategoryChange(c);
                  setMobileFiltersOpen(false);
                }}
                selectedBrand={brand}
                onBrandChange={(b) => {
                  handleBrandChange(b);
                  setMobileFiltersOpen(false);
                }}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onPriceChange={handlePriceChange}
                inStockOnly={inStockOnly}
                onInStockChange={handleInStockChange}
                onClearAll={() => {
                  handleClearAllFilters();
                  setMobileFiltersOpen(false);
                }}
                hasActiveFilters={hasActiveFilters}
              />
            </div>
          </div>
        )}

        {/* Catalog Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search & Sort Controls Bar */}
          <div className="card-automotive p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="w-full sm:max-w-md">
              <ProductSearch
                value={query}
                onChange={handleSearchChange}
                isLoading={isLoading}
              />
            </div>

            <div className="self-end sm:self-auto shrink-0">
              <ProductSort
                sortBy={sortBy}
                sortDirection={sortDirection}
                onChange={handleSortChange}
              />
            </div>
          </div>

          {/* Product Grid */}
          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            isError={isError}
            errorMessage={getErrorMessage(error)}
            onRetry={() => refetch()}
            onResetFilters={handleClearAllFilters}
            isPreFiltered={Boolean(selectedVehicle)}
          />

          {/* Pagination */}
          {pageData && (
            <ProductPagination
              currentPage={pageData.pageNumber}
              totalPages={pageData.totalPages}
              totalElements={pageData.totalElements}
              pageSize={pageData.pageSize}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ShopPage;
