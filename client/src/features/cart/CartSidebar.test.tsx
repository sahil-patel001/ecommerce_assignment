import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { CartSidebar } from './CartSidebar';
import type { Cart } from '../../types';

const cart: Cart = {
  id: 'cart-1',
  items: [
    {
      productId: 'p1',
      quantity: 2,
      product: {
        id: 'p1',
        name: 'Canvas Weekender',
        slug: 'canvas-weekender',
        description: 'A durable travel bag.',
        price: 129,
        images: ['https://example.com/bag.jpg'],
        stock: 8,
        category: 'Bags'
      }
    },
    {
      productId: 'p2',
      quantity: 1,
      product: {
        id: 'p2',
        name: 'Leather Pouch',
        slug: 'leather-pouch',
        description: 'Compact pouch for everyday carry.',
        price: 45,
        images: ['https://example.com/pouch.jpg'],
        stock: 4,
        category: 'Accessories'
      }
    }
  ]
};

describe('CartSidebar', () => {
  it('renders the calculated total and calls quantity/remove handlers', async () => {
    const onClose = vi.fn();
    const onIncrement = vi.fn();
    const onDecrement = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartSidebar
        cart={cart}
        isOpen
        isUpdating={false}
        onClose={onClose}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText('₹303.00')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Increase Canvas Weekender quantity' }));
    await userEvent.click(screen.getByRole('button', { name: 'Decrease Canvas Weekender quantity' }));
    await userEvent.click(screen.getByRole('button', { name: 'Remove Leather Pouch' }));

    expect(onIncrement).toHaveBeenCalledWith('p1', 3);
    expect(onDecrement).toHaveBeenCalledWith('p1', 1);
    expect(onRemove).toHaveBeenCalledWith('p2');
  });

  it('closes when the backdrop outside the drawer is clicked', async () => {
    const onClose = vi.fn();

    render(
      <CartSidebar
        cart={cart}
        isOpen
        isUpdating={false}
        onClose={onClose}
        onIncrement={vi.fn()}
        onDecrement={vi.fn()}
        onRemove={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: 'Close cart drawer' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
