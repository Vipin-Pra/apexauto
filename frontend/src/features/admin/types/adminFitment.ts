export interface AdminFitment {
  id: number;
  productId: number;
  productSku: string;
  productName: string;
  vehicleId: number;
  vehicleSummary: string;
  createdAt?: string;
}

export interface AssignFitmentRequest {
  productId: number;
  vehicleId: number;
}
