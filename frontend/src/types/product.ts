export interface Product {
  id: number;
  sku: string;
  partNumber: string;
  brand: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  active: boolean;
  imageUrl?: string;
}
