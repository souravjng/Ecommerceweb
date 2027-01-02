import { createSlice } from '@reduxjs/toolkit';

const load = () => {
  try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
};
const sum = (items) => items.reduce((n, p) => n + p.price * p.Quantity, 0);
const save = (state) => {
  state.totalofcartproducts = sum(state.cartproducts);
  try { localStorage.setItem('cart', JSON.stringify(state.cartproducts)); } catch {}
};
const saved = load();

const cartSlice = createSlice({
  name: 'cart',
  initialState: { cartproducts: saved, totalofcartproducts: sum(saved) },
  reducers: {
    Addtocart(state, { payload }) {
      const found = state.cartproducts.find((p) => p.productid === payload.productid);
      if (found) found.Quantity = payload.Quantity;
      else state.cartproducts.push(payload);
      save(state);
    },
    Setquantity(state, { payload }) {
      const found = state.cartproducts.find((p) => p.productid === payload.productid);
      if (found) found.Quantity = payload.Quantity;
      save(state);
    },
    Clearcart(state) {
      state.cartproducts = [];
      save(state);
    },
    Deletefromcart(state, { payload }) {
      state.cartproducts = state.cartproducts.filter((p) => p.productid !== payload);
      save(state);
    },
  },
});
export const { Addtocart, Setquantity, Deletefromcart, Clearcart } = cartSlice.actions;
export default cartSlice.reducer;
