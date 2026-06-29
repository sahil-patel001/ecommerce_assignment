import { z } from 'zod';

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid product id');
const quantity = z.number().int().min(1, 'Quantity must be at least 1');

export const addCartItemSchema = z.object({
  productId: objectId,
  quantity
});

export const updateCartItemSchema = z.object({
  quantity
});

export const productIdParamSchema = z.object({
  productId: objectId
});
