import { Types } from 'mongoose';
import { AppError } from '../errors/AppError';
import { Cart } from '../models/cart.model';
import { Product } from '../models/product.model';

type PopulatedCartItem = {
  productId: {
    _id: Types.ObjectId;
    id?: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    images: string[];
    stock: number;
    category?: string;
  };
  quantity: number;
};

export async function getCart(cartId: string) {
  const cart = await Cart.findOne({ cartId }).populate('items.productId');
  return formatCart(cartId, cart?.items as unknown as PopulatedCartItem[] | undefined);
}

export async function addItemToCart(cartId: string, productId: string, quantity: number) {
  const productObjectId = new Types.ObjectId(productId);
  const product = await Product.findOne({ _id: productId, isActive: true });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (quantity > product.stock) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  await ensureCart(cartId);

  const incrementResult = await Cart.updateOne(
    {
      cartId,
      items: {
        $elemMatch: {
          productId: productObjectId,
          quantity: { $lte: product.stock - quantity }
        }
      }
    },
    { $inc: { 'items.$.quantity': quantity } }
  );

  if (incrementResult.modifiedCount > 0) {
    return getCart(cartId);
  }

  const existingItem = await Cart.exists({
    cartId,
    items: { $elemMatch: { productId: productObjectId } }
  });

  if (existingItem) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  const pushResult = await Cart.updateOne(
    { cartId, 'items.productId': { $ne: productObjectId } },
    { $push: { items: { productId: productObjectId, quantity } } }
  );

  if (pushResult.modifiedCount === 0) {
    return addItemToCart(cartId, productId, quantity);
  }

  return getCart(cartId);
}

export async function updateCartItem(cartId: string, productId: string, quantity: number) {
  const productObjectId = new Types.ObjectId(productId);
  const product = await Product.findOne({ _id: productId, isActive: true });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (quantity > product.stock) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  const updateResult = await Cart.updateOne(
    { cartId, items: { $elemMatch: { productId: productObjectId } } },
    { $set: { 'items.$.quantity': quantity } }
  );

  if (updateResult.matchedCount > 0) {
    return getCart(cartId);
  }

  const cartExists = await Cart.exists({ cartId });

  if (!cartExists) {
    throw new AppError('Cart not found', 404);
  }

  throw new AppError('Cart item not found', 404);
}

export async function removeCartItem(cartId: string, productId: string) {
  await Cart.updateOne({ cartId }, { $pull: { items: { productId: new Types.ObjectId(productId) } } });
  return getCart(cartId);
}

async function ensureCart(cartId: string) {
  try {
    await Cart.updateOne({ cartId }, { $setOnInsert: { cartId, items: [] } }, { upsert: true });
  } catch (error) {
    if (!isDuplicateKeyError(error)) {
      throw error;
    }
  }
}

function isDuplicateKeyError(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;
}

function formatCart(cartId: string, items: PopulatedCartItem[] = []) {
  return {
    id: cartId,
    items: items
      .filter((item) => item.productId)
      .map((item) => ({
        productId: item.productId._id.toString(),
        quantity: item.quantity,
        product: {
          id: item.productId._id.toString(),
          name: item.productId.name,
          slug: item.productId.slug,
          description: item.productId.description,
          price: item.productId.price,
          images: item.productId.images,
          stock: item.productId.stock,
          category: item.productId.category
        }
      }))
  };
}
