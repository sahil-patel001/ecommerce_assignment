import { createAsyncThunk, createSelector, createSlice, isAnyOf } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { Cart } from '../../types';
import type { RootState } from '../../store';

type CartState = {
  cart: Cart | null;
  isLoading: boolean;
  isUpdating: boolean;
  isOpen: boolean;
  error: string | null;
};

const initialState: CartState = {
  cart: null,
  isLoading: false,
  isUpdating: false,
  isOpen: false,
  error: null
};

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const response = await api.getCart();
  return response.cart;
});

export const addCartItem = createAsyncThunk(
  'cart/addCartItem',
  async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const response = await api.addCartItem(productId, quantity);
    return response.cart;
  }
);

export const updateCartQuantity = createAsyncThunk(
  'cart/updateCartQuantity',
  async ({ productId, quantity }: { productId: string; quantity: number }) => {
    const response = await api.updateCartItem(productId, quantity);
    return response.cart;
  }
);

export const removeCartItem = createAsyncThunk('cart/removeCartItem', async (productId: string) => {
  const response = await api.removeCartItem(productId);
  return response.cart;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Unable to load cart';
      })
      .addMatcher(
        isAnyOf(addCartItem.pending, updateCartQuantity.pending, removeCartItem.pending),
        (state) => {
          state.isUpdating = true;
          state.error = null;
        }
      )
      .addMatcher(
        isAnyOf(addCartItem.fulfilled, updateCartQuantity.fulfilled, removeCartItem.fulfilled),
        (state, action) => {
          state.isUpdating = false;
          state.cart = action.payload;
          state.isOpen = true;
        }
      )
      .addMatcher(
        isAnyOf(addCartItem.rejected, updateCartQuantity.rejected, removeCartItem.rejected),
        (state, action) => {
          state.isUpdating = false;
          state.error = action.error.message ?? 'Cart update failed';
        }
      );
  }
});

export const { openCart, closeCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.cart?.items ?? [];

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((count, item) => count + item.quantity, 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0)
);
