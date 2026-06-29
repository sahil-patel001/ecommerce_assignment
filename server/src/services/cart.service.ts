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
  const product = await Product.findOne({ _id: productId, isActive: true });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (quantity > product.stock) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  const cart = await Cart.findOneAndUpdate(
    { cartId },
    { $setOnInsert: { cartId } },
    { upsert: true, new: true }
  );

  const existingItem = cart.items.find((item) => item.productId.toString() === productId);
  const nextQuantity = (existingItem?.quantity ?? 0) + quantity;

  if (nextQuantity > product.stock) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  if (existingItem) {
    existingItem.quantity = nextQuantity;
  } else {
    cart.items.push({ productId: new Types.ObjectId(productId), quantity });
  }

  await cart.save();
  return getCart(cartId);
}

export async function updateCartItem(cartId: string, productId: string, quantity: number) {
  const product = await Product.findOne({ _id: productId, isActive: true });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  if (quantity > product.stock) {
    throw new AppError('Requested quantity exceeds available stock', 400);
  }

  const cart = await Cart.findOne({ cartId });

  if (!cart) {
    throw new AppError('Cart not found', 404);
  }

  const item = cart.items.find((cartItem) => cartItem.productId.toString() === productId);

  if (!item) {
    throw new AppError('Cart item not found', 404);
  }

  item.quantity = quantity;
  await cart.save();

  return getCart(cartId);
}

export async function removeCartItem(cartId: string, productId: string) {
  await Cart.updateOne({ cartId }, { $pull: { items: { productId } } });
  return getCart(cartId);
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
