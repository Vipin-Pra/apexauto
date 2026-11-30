export type PaymentStatusType = 'UNPAID' | 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
export type OrderStatusType = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'EXPIRED';

export interface OrderItemDetail {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderDetail {
  id: number;
  orderNumber: string;
  totalAmount: number;
  orderStatus: OrderStatusType;
  paymentStatus: PaymentStatusType;
  shippingAddress: string;
  billingAddress?: string;
  createdAt: string;
  items: OrderItemDetail[];
}

export interface PaymentStatusResponse {
  orderNumber: string;
  paymentStatus: PaymentStatusType;
  amount: number;
  message?: string;
}
