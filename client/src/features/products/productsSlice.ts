import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { Product } from '../../types';

type ProductsState = {
  items: Product[];
  isLoading: boolean;
  error: string | null;
};

const initialState: ProductsState = {
  items: [],
  isLoading: false,
  error: null
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await api.getProducts();
  return response.products;
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Unable to load products';
      });
  }
});

export const productsReducer = productsSlice.reducer;
