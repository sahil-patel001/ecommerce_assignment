import { useCallback, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link, Route, Routes } from 'react-router-dom';
import { CartSidebar } from './features/cart/CartSidebar';
import {
  closeCart,
  fetchCart,
  openCart,
  removeCartItem,
  selectCartCount,
  updateCartQuantity
} from './features/cart/cartSlice';
import { useAppDispatch, useAppSelector } from './hooks';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductListPage } from './pages/ProductListPage';

export function App() {
  const dispatch = useAppDispatch();
  const { cart, isOpen, isLoading, isUpdating, error } = useAppSelector((state) => state.cart);
  const cartCount = useAppSelector(selectCartCount);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleIncrement = useCallback(
    (productId: string, quantity: number) => {
      dispatch(updateCartQuantity({ productId, quantity }));
    },
    [dispatch]
  );

  const handleDecrement = useCallback(
    (productId: string, quantity: number) => {
      if (quantity < 1) {
        dispatch(removeCartItem(productId));
        return;
      }

      dispatch(updateCartQuantity({ productId, quantity }));
    },
    [dispatch]
  );

  const handleRemove = useCallback(
    (productId: string) => {
      dispatch(removeCartItem(productId));
    },
    [dispatch]
  );

  return (
    <>
      <header className="site-header">
        <Link to="/" className="site-header__brand">
          Cart Studio
        </Link>
        <button type="button" className="cart-button" onClick={() => dispatch(openCart())}>
          <ShoppingCart size={18} aria-hidden="true" />
          Cart
          <span>{cartCount}</span>
        </button>
      </header>
      <Routes>
        <Route path="/" element={<ProductListPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
      </Routes>
      <CartSidebar
        cart={cart}
        isOpen={isOpen}
        isLoading={isLoading}
        isUpdating={isUpdating}
        error={error}
        onClose={() => dispatch(closeCart())}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
      />
    </>
  );
}
