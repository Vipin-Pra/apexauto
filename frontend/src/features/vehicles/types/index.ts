export interface Vehicle {
  id: number;
  year: number;
  make: string;
  model: string;
  submodel?: string;
  engine?: string;
}

export interface VehicleVariant {
  id: number;
  year: number;
  make: string;
  model: string;
  submodel?: string;
  engine?: string;
}

export interface AmbiguousVehicleResponse {
  message: string;
  matchCount: number;
  availableVariants: VehicleVariant[];
}

export interface VehicleFilterState {
  year?: number;
  make?: string;
  model?: string;
  submodel?: string;
  engine?: string;
  vehicleId?: number;
}
