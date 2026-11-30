export * from './api';

export type Role = 'ROLE_CUSTOMER' | 'ROLE_ADMIN';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
}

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
  submodel: string;
  engine: string;
}

export interface Product {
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
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  stockAvailable: number;
}

export interface Cart {
  id: number;
  totalItems: number;
  subtotal: number;
  items: CartItem[];
}
