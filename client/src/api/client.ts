import type { Cart, Product } from '../types';
import { getOrCreateCartId } from '../utils/cartId';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

type RequestOptions = RequestInit & {
  withCart?: boolean;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (options.withCart) {
    headers.set('X-Cart-Id', getOrCreateCartId());
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message ?? 'Request failed');
  }

  return payload;
}

export const api = {
  async getProducts() {
    return request<{ products: Product[] }>('/api/products');
  },
  async getProduct(slug: string) {
    return request<{ product: Product }>(`/api/products/${slug}`);
  },
  async getCart() {
    return request<{ cart: Cart }>('/api/cart', { withCart: true });
  },
  async addCartItem(productId: string, quantity: number) {
    return request<{ cart: Cart }>('/api/cart/items', {
      method: 'POST',
      withCart: true,
      body: JSON.stringify({ productId, quantity })
    });
  },
  async updateCartItem(productId: string, quantity: number) {
    return request<{ cart: Cart }>(`/api/cart/items/${productId}`, {
      method: 'PATCH',
      withCart: true,
      body: JSON.stringify({ quantity })
    });
  },
  async removeCartItem(productId: string) {
    return request<{ cart: Cart }>(`/api/cart/items/${productId}`, {
      method: 'DELETE',
      withCart: true
    });
  }
};
