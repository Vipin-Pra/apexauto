import apiClient from '@/services/api';
import { ApiResponse } from '@/types/api';
import { Vehicle, VehicleVariant } from '../types';

export const vehicleService = {
  async getYears(): Promise<number[]> {
    const response = await apiClient.get<ApiResponse<number[]>>('/vehicles/years');
    return response.data.data;
  },

  async getMakes(year: number): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>('/vehicles/makes', {
      params: { year },
    });
    return response.data.data;
  },

  async getModels(year: number, make: string): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>('/vehicles/models', {
      params: { year, make },
    });
    return response.data.data;
  },

  async getVariants(year: number, make: string, model: string): Promise<VehicleVariant[]> {
    const response = await apiClient.get<ApiResponse<VehicleVariant[]>>('/vehicles/variants', {
      params: { year, make, model },
    });
    return response.data.data;
  },

  async resolveVehicle(params: {
    year: number;
    make: string;
    model: string;
    submodel?: string;
    engine?: string;
  }): Promise<Vehicle> {
    const response = await apiClient.get<ApiResponse<Vehicle>>('/vehicles/resolve', {
      params,
    });
    return response.data.data;
  },
};

export default vehicleService;
