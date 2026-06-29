export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  category?: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  product: Product;
};

export type Cart = {
  id: string;
  items: CartItem[];
};

export type ApiError = {
  message: string;
  details?: unknown;
};
