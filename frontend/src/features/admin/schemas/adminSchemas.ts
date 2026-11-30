import { z } from 'zod';

export const adminProductSchema = z.object({
  sku: z
    .string()
    .trim()
    .min(1, 'SKU is mandatory')
    .max(50, 'SKU cannot exceed 50 characters'),
  name: z
    .string()
    .trim()
    .min(2, 'Product name must be at least 2 characters')
    .max(255, 'Product name cannot exceed 255 characters'),
  description: z.string().trim().optional(),
  price: z.coerce
    .number({ invalid_type_error: 'Price must be a valid number' })
    .positive('Price must be strictly positive (> 0)'),
  stockQuantity: z.coerce
    .number({ invalid_type_error: 'Stock quantity must be a valid number' })
    .int('Stock quantity must be a whole integer')
    .nonnegative('Stock quantity cannot be negative (>= 0)'),
  oemPartNumber: z.string().trim().optional(),
  category: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  imageUrl: z
    .string()
    .trim()
    .url('Must be a valid URL (http/https)')
    .or(z.literal(''))
    .optional(),
  active: z.boolean().default(true),
});

export type AdminProductFormValues = z.infer<typeof adminProductSchema>;

export const updateStockSchema = z.object({
  stockQuantity: z.coerce
    .number({ invalid_type_error: 'Stock quantity must be a valid integer' })
    .int('Stock quantity must be a whole integer')
    .nonnegative('Stock quantity cannot be negative'),
});

export type UpdateStockFormValues = z.infer<typeof updateStockSchema>;

export const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(['PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'], {
    required_error: 'Please select an order fulfillment status',
  }),
});

export type UpdateOrderStatusFormValues = z.infer<typeof updateOrderStatusSchema>;
