import { Router } from 'express';
import { AppError } from '../errors/AppError';
import { asyncHandler } from '../middleware/asyncHandler';
import {
  addItemToCart,
  getCart,
  removeCartItem,
  updateCartItem
} from '../services/cart.service';
import {
  addCartItemSchema,
  productIdParamSchema,
  updateCartItemSchema
} from '../validators/cartSchemas';

export const cartRouter = Router();

cartRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const cartId = getCartId(req.header('X-Cart-Id'));
    res.json({ cart: await getCart(cartId) });
  })
);

cartRouter.post(
  '/items',
  asyncHandler(async (req, res) => {
    const cartId = getCartId(req.header('X-Cart-Id'));
    const body = addCartItemSchema.parse(req.body);
    const cart = await addItemToCart(cartId, body.productId, body.quantity);
    res.status(201).json({ cart });
  })
);

cartRouter.patch(
  '/items/:productId',
  asyncHandler(async (req, res) => {
    const cartId = getCartId(req.header('X-Cart-Id'));
    const { productId } = productIdParamSchema.parse(req.params);
    const { quantity } = updateCartItemSchema.parse(req.body);
    res.json({ cart: await updateCartItem(cartId, productId, quantity) });
  })
);

cartRouter.delete(
  '/items/:productId',
  asyncHandler(async (req, res) => {
    const cartId = getCartId(req.header('X-Cart-Id'));
    const { productId } = productIdParamSchema.parse(req.params);
    res.json({ cart: await removeCartItem(cartId, productId) });
  })
);

function getCartId(cartId?: string) {
  if (!cartId?.trim()) {
    throw new AppError('X-Cart-Id header is required', 400);
  }

  return cartId.trim();
}
