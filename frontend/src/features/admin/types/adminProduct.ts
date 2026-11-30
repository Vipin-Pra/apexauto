export interface AdminProduct {
  id: number;
  sku: string;
  name: string;
  description?: string | null;
  price: number;
  stockQuantity: number;
  oemPartNumber?: string | null;
  category?: string | null;
  brand?: string | null;
  imageUrl?: string | null;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminProductRequest {
  sku: string;
  name: string;
  description?: string;
  price: number;
  stockQuantity: number;
  oemPartNumber?: string;
  category?: string;
  brand?: string;
  imageUrl?: string;
  active?: boolean;
}

export interface AdminProductQueryParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}
