export interface ShippingAddress {
  fullName: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CreateCheckoutRequest {
  shippingAddress: ShippingAddress;
  billingAddress?: ShippingAddress;
}

export interface CheckoutSessionResponse {
  orderId: number;
  orderNumber: string;
  stripeSessionId: string;
  checkoutUrl: string;
}
