import { OrderStatusType, PaymentStatusType } from '@/features/orders/types/order';

export interface AdminOrder {
  id: number;
  orderNumber: string;
  customerId?: number | null;
  customerEmail?: string | null;
  customerName?: string | null;
  totalAmount: number;
  orderStatus: OrderStatusType;
  paymentStatus: PaymentStatusType;
  shippingAddress: string;
  createdAt: string;
  itemsCount: number;
}

export interface AdminOrderQueryParams {
  orderStatus?: OrderStatusType;
  paymentStatus?: PaymentStatusType;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
}

export interface UpdateOrderStatusRequest {
  orderStatus: OrderStatusType;
}
