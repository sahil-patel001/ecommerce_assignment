import { configureStore } from '@reduxjs/toolkit';
import { cartReducer } from './features/cart/cartSlice';
import { productDetailsReducer } from './features/products/productDetailsSlice';
import { productsReducer } from './features/products/productsSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    productDetails: productDetailsReducer,
    products: productsReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
