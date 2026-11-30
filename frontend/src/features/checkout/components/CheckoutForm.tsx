import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutFormSchema, CheckoutFormData } from '../schemas/checkoutSchema';
import ShippingAddressForm from './ShippingAddressForm';
import BillingAddressForm from './BillingAddressForm';
import PaymentMethodInfo from './PaymentMethodInfo';
import OrderSummary from './OrderSummary';
import { Cart } from '@/features/cart/types/cart';
import useCheckout from '../hooks/useCheckout';
import { useAuthStore } from '@/features/authentication/store/authStore';

interface CheckoutFormProps {
  cart: Cart;
}

export function CheckoutForm({ cart }: CheckoutFormProps) {
  const { user } = useAuthStore();
  const { initiateCheckout, isSubmitting } = useCheckout();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      shippingAddress: {
        fullName: user?.fullName || '',
        phone: user?.phone || '',
        streetAddress: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'United States',
      },
      billingSameAsShipping: true,
    },
  });

  const billingSameAsShipping = watch('billingSameAsShipping');

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      await initiateCheckout({
        shippingAddress: data.shippingAddress,
        billingAddress: data.billingSameAsShipping ? data.shippingAddress : data.billingAddress,
      });
    } catch {
      // Handled in useCheckout mutation onError
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Forms Column */}
      <div className="lg:col-span-2 space-y-6">
        <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <ShippingAddressForm register={register} errors={errors} />

          {/* Same as shipping checkbox */}
          <div className="card-automotive p-4 flex items-center gap-3">
            <input
              type="checkbox"
              id="billingSameAsShipping"
              {...register('billingSameAsShipping')}
              className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-amber-500 focus:ring-amber-500 focus:ring-offset-slate-950"
            />
            <label
              htmlFor="billingSameAsShipping"
              className="text-xs font-semibold text-slate-200 cursor-pointer select-none"
            >
              Billing address is the same as shipping address
            </label>
          </div>

          {!billingSameAsShipping && (
            <BillingAddressForm register={register} errors={errors} />
          )}

          <PaymentMethodInfo />
        </form>
      </div>

      {/* Summary Column */}
      <div className="lg:col-span-1">
        <OrderSummary cart={cart} isSubmitting={isSubmitting} />
      </div>
    </div>
  );
}

export default CheckoutForm;
