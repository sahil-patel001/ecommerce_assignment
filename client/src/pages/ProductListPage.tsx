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
        .then(() => dispatch(openCart()))
        .catch(() => dispatch(openCart()));
    },
    [dispatch]
  );

  if (isLoading) {
    return <LoadingState label="Loading products" variant="products" />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">MERN practical assignment</p>
          <h1>Carry goods with a cleaner cart flow.</h1>
          <div className="hero__meta" aria-label="Store highlights">
            <span>{items.length} products</span>
            <span>Redux cart</span>
            <span>Mongo backed</span>
          </div>
        </div>
        <p className="hero__copy">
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
