import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'product',
  initialState: { data: [], uniquecategory: [], featurelaptops: [], featurephones: [], status: 'success' },
  reducers: {
    setProducts(state, { payload }) {
      state.data = payload.products;
      state.uniquecategory = [...new Set(state.data.map((p) => p.category))];
      state.featurephones = state.data.filter((p) => p.category === 'smartphones');
      state.featurelaptops = state.data.filter((p) => p.category === 'laptops');
    },
    setStatus(state, { payload }) { state.status = payload; },
  },
});
export const { setProducts, setStatus } = productSlice.actions;
export default productSlice.reducer;

export function fetchProducts() {
  return async (dispatch) => {
    dispatch(setStatus('loading'));
    try {
      const res = await fetch('https://dummyjson.com/products?limit=0');
      if (!res.ok) throw new Error(res.status);
      dispatch(setProducts(await res.json()));
      dispatch(setStatus('success'));
    } catch {
      dispatch(setStatus('error'));
    }
  };
}
