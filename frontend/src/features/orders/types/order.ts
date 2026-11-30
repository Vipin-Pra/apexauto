export type OrderStatusType =
  | 'PENDING'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'EXPIRED';

export type PaymentStatusType = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface CustomerOrder {
  id: number;
  orderNumber: string;
  totalAmount: number;
  orderStatus: OrderStatusType;
  paymentStatus: PaymentStatusType;
  shippingAddress: string;
  billingAddress?: string;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderQueryParams {
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}
