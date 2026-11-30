export interface ProductSummary {
  id: number;
  sku: string;
  name: string;
  price: number;
  stockQuantity: number;
  oemPartNumber?: string;
  category?: string;
  brand?: string;
  imageUrl?: string;
  active: boolean;
}

export interface ProductDetails {
  id: number;
  sku: string;
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  oemPartNumber?: string;
  category?: string;
  brand?: string;
  imageUrl?: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductFilterParams {
  query?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  vehicleId?: number;
  year?: number;
  make?: string;
  model?: string;
  submodel?: string;
  engine?: string;
  page?: number;
  size?: number;
  sortBy?: 'id' | 'price' | 'name' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
}

export interface ProductFitment {
  id: number;
  productId: number;
  productSku: string;
  productName: string;
  vehicleId: number;
  vehicleSummary: string;
  createdAt?: string;
}

export interface CompatibilityCheckResult {
  productId: number;
  vehicleId: number;
  compatible: boolean;
}
