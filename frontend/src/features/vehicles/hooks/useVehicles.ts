import { useQuery, useMutation } from '@tanstack/react-query';
import vehicleService from '../services/vehicleService';
import { Vehicle } from '../types';

export const vehicleKeys = {
  all: ['vehicles'] as const,
  years: () => [...vehicleKeys.all, 'years'] as const,
  makes: (year?: number) => [...vehicleKeys.all, 'makes', year] as const,
  models: (year?: number, make?: string) => [...vehicleKeys.all, 'models', year, make] as const,
  variants: (year?: number, make?: string, model?: string) =>
    [...vehicleKeys.all, 'variants', year, make, model] as const,
};

export function useVehicleYears() {
  return useQuery({
    queryKey: vehicleKeys.years(),
    queryFn: () => vehicleService.getYears(),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useVehicleMakes(year?: number) {
  return useQuery({
    queryKey: vehicleKeys.makes(year),
    queryFn: () => (year ? vehicleService.getMakes(year) : Promise.resolve([])),
    enabled: Boolean(year),
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
}

export function useVehicleModels(year?: number, make?: string) {
  return useQuery({
    queryKey: vehicleKeys.models(year, make),
    queryFn: () =>
      year && make ? vehicleService.getModels(year, make) : Promise.resolve([]),
    enabled: Boolean(year && make),
    staleTime: 1000 * 60 * 30,
  });
}

export function useVehicleVariants(year?: number, make?: string, model?: string) {
  return useQuery({
    queryKey: vehicleKeys.variants(year, make, model),
    queryFn: () =>
      year && make && model
        ? vehicleService.getVariants(year, make, model)
        : Promise.resolve([]),
    enabled: Boolean(year && make && model),
    staleTime: 1000 * 60 * 15,
  });
}

export function useResolveVehicleMutation() {
  return useMutation({
    mutationFn: (params: {
      year: number;
      make: string;
      model: string;
      submodel?: string;
      engine?: string;
    }) => vehicleService.resolveVehicle(params),
  });
}
