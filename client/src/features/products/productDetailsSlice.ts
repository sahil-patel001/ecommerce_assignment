import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../../api/client';
import type { Product } from '../../types';

type ProductDetailsState = {
  item: Product | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: ProductDetailsState = {
  item: null,
  isLoading: false,
  error: null
};

export const fetchProductDetails = createAsyncThunk(
  'productDetails/fetchProductDetails',
  async (slug: string) => {
    const response = await api.getProduct(slug);
    return response.product;
  }
);

const productDetailsSlice = createSlice({
  name: 'productDetails',
  initialState,
  reducers: {
    clearProductDetails: (state) => {
      state.item = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.item = action.payload;
      })
      .addCase(fetchProductDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Unable to load product details';
      });
  }
});

export const { clearProductDetails } = productDetailsSlice.actions;
export const productDetailsReducer = productDetailsSlice.reducer;
