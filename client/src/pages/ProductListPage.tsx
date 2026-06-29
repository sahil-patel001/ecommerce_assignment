import { useCallback, useEffect } from 'react';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { addCartItem, openCart } from '../features/cart/cartSlice';
import { ProductCard } from '../features/products/ProductCard';
import { fetchProducts } from '../features/products/productsSlice';
import { useAppDispatch, useAppSelector } from '../hooks';

export function ProductListPage() {
  const dispatch = useAppDispatch();
  const { items, isLoading, error } = useAppSelector((state) => state.products);
  const isUpdatingCart = useAppSelector((state) => state.cart.isUpdating);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = useCallback(
    (productId: string) => {
      dispatch(addCartItem({ productId, quantity: 1 }))
        .unwrap()
        .then(() => dispatch(openCart()));
    },
    [dispatch]
  );

  if (isLoading) {
    return <LoadingState label="Loading products" />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <p>Practical MERN assignment</p>
          <h1>Shopping Cart</h1>
        </div>
        <p>
          Browse products, inspect detailed galleries, and manage cart quantities through a typed
          Redux and Express workflow.
        </p>
      </section>

      <section className="product-grid" aria-label="Products">
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdding={isUpdatingCart}
            onAddToCart={handleAddToCart}
          />
        ))}
      </section>
    </main>
  );
}
