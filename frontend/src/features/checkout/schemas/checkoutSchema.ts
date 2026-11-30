import { z } from 'zod';

export const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required (min 2 characters)'),
  phone: z.string().min(7, 'Valid phone number is required (min 7 digits)'),
  streetAddress: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State / Province is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country: z.string().min(2, 'Country is required'),
});

export const checkoutFormSchema = z
  .object({
    shippingAddress: addressSchema,
    billingSameAsShipping: z.boolean().default(true),
    billingAddress: addressSchema.optional(),
  })
  .refine(
    (data) => {
      if (!data.billingSameAsShipping) {
        return Boolean(data.billingAddress && data.billingAddress.fullName && data.billingAddress.streetAddress);
      }
      return true;
    },
    {
      message: 'Please complete all required billing address fields',
      path: ['billingAddress'],
    }
  );

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;
export type AddressFormData = z.infer<typeof addressSchema>;
