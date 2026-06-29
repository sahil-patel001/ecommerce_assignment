import { memo, useCallback } from 'react';
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { Button } from '../../components/Button';
import { CartSkeleton } from '../../components/LoadingState';
import { Price } from '../../components/Price';
import type { Cart, CartItem } from '../../types';
import { formatCurrency, getPrimaryImage } from '../../utils/formatters';

type CartSidebarProps = {
  cart: Cart | null;
  isOpen: boolean;
  isLoading?: boolean;
  isUpdating: boolean;
  error?: string | null;
  onClose: () => void;
  onIncrement: (productId: string, quantity: number) => void;
  onDecrement: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

type CartItemRowProps = {
  item: CartItem;
  isUpdating: boolean;
  onIncrement: (productId: string, quantity: number) => void;
  onDecrement: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
};

const CartItemRow = memo(function CartItemRow({
  item,
  isUpdating,
  onIncrement,
  onDecrement,
  onRemove
}: CartItemRowProps) {
  const handleIncrement = useCallback(() => {
    onIncrement(item.productId, item.quantity + 1);
  }, [item.productId, item.quantity, onIncrement]);

  const handleDecrement = useCallback(() => {
    onDecrement(item.productId, item.quantity - 1);
  }, [item.productId, item.quantity, onDecrement]);

  const handleRemove = useCallback(() => {
    onRemove(item.productId);
  }, [item.productId, onRemove]);

  return (
    <li className="cart-item">
      <div className="cart-item__media">
        <img src={getPrimaryImage(item.product.images)} alt="" onError={handleImageError} />
      </div>
      <div className="cart-item__content">
        <div className="cart-item__details">
          <h3>{item.product.name}</h3>
          <Price value={item.product.price} />
        </div>
        <div className="cart-item__controls">
          <div className="cart-item__quantity" aria-label={`${item.product.name} quantity controls`}>
            <Button
              type="button"
              variant="secondary"
              aria-label={`Decrease ${item.product.name} quantity`}
              disabled={isUpdating || item.quantity <= 1}
              onClick={handleDecrement}
            >
              <Minus size={16} aria-hidden="true" />
            </Button>
            <span>{item.quantity}</span>
            <Button
              type="button"
              variant="secondary"
              aria-label={`Increase ${item.product.name} quantity`}
              disabled={isUpdating || item.quantity >= item.product.stock}
              onClick={handleIncrement}
            >
              <Plus size={16} aria-hidden="true" />
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            aria-label={`Remove ${item.product.name}`}
            disabled={isUpdating}
            onClick={handleRemove}
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </li>
  );
});

export function CartSidebar({
  cart,
  isOpen,
  isLoading = false,
  isUpdating,
  error,
  onClose,
  onIncrement,
  onDecrement,
  onRemove
}: CartSidebarProps) {
  const items = cart?.items ?? [];
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          className="cart-backdrop"
          aria-label="Close cart drawer"
          onClick={onClose}
        />
      ) : null}
      <aside
        className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}
        aria-hidden={!isOpen}
        aria-label="Shopping cart"
      >
        <div className="cart-drawer__header">
          <div>
            <p>
              <ShoppingCart size={14} aria-hidden="true" />
              Shopping cart
            </p>
            <h2>{items.length} item{items.length === 1 ? '' : 's'}</h2>
          </div>
          <Button type="button" variant="ghost" aria-label="Close cart" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </Button>
        </div>

        {error ? <div className="cart-drawer__error">{error}</div> : null}

        {isLoading ? (
          <CartSkeleton />
        ) : items.length === 0 ? (
          <div className="cart-drawer__empty">Your cart is empty.</div>
        ) : (
          <ul className="cart-drawer__items">
            {items.map((item) => (
              <CartItemRow
                key={item.productId}
                item={item}
                isUpdating={isUpdating}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onRemove={onRemove}
              />
            ))}
          </ul>
        )}

        <div className="cart-drawer__footer">
          <span>Total</span>
          <strong>{formatCurrency(total)}</strong>
        </div>
      </aside>
    </>
  );
}

function handleImageError(event: React.SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.src = '/placeholder-product.svg';
}
