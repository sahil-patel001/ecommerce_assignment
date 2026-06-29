const CART_ID_STORAGE_KEY = 'shopping-cart-id';

export function getOrCreateCartId() {
  const existingCartId = localStorage.getItem(CART_ID_STORAGE_KEY);

  if (existingCartId) {
    return existingCartId;
  }

  const cartId = crypto.randomUUID();
  localStorage.setItem(CART_ID_STORAGE_KEY, cartId);
  return cartId;
}
