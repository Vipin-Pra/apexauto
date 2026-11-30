export interface CartItem {
  id: number;
  productId: number;
  sku: string;
  productName: string;
  imageUrl?: string | null;
  unitPrice: number;
  quantity: number;
  itemSubtotal: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export interface AddCartItemRequest {
  productId: number;
  quantity: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}
