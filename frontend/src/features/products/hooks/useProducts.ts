import { useQuery } from '@tanstack/react-query';
import productService from '../services/productService';
import { ProductFilterParams } from '../types/product';

export const productKeys = {
  all: ['products'] as const,
  list: (params: ProductFilterParams) => [...productKeys.all, 'list', params] as const,
  detail: (id: number) => [...productKeys.all, 'detail', id] as const,
  fitments: (productId: number) => [...productKeys.all, 'fitments', productId] as const,
  compatibility: (productId?: number, vehicleId?: number) =>
    [...productKeys.all, 'compatibility', productId, vehicleId] as const,
};

export function useProducts(params: ProductFilterParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => {
      if (params.vehicleId) {
        return productService.getProductsByFitment(params);
      }
      return productService.getProducts(params);
    },
    staleTime: 1000 * 60 * 2,
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getProductById(id),
    enabled: Boolean(id && !isNaN(id)),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCompatibleVehicles(productId: number) {
  return useQuery({
    queryKey: productKeys.fitments(productId),
    queryFn: () => productService.getCompatibleVehicles(productId),
    enabled: Boolean(productId && !isNaN(productId)),
    staleTime: 1000 * 60 * 5,
  });
}

export function useCompatibilityCheck(productId?: number, vehicleId?: number) {
  return useQuery({
    queryKey: productKeys.compatibility(productId, vehicleId),
    queryFn: () =>
      productId && vehicleId
        ? productService.checkCompatibility(productId, vehicleId)
        : Promise.resolve({ productId: productId || 0, vehicleId: vehicleId || 0, compatible: false }),
    enabled: Boolean(productId && vehicleId),
    staleTime: 1000 * 60 * 5,
  });
}
