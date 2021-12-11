import { ADD_TO_CART, REMOVE_FROM_CART, EDIT_IN_CART, EMPTY_CART } from '../actions';
import { Cart, CartItem } from '@fm-tools/core';

export default {
  state: () => ({
    cart: [] as Cart,
  }),

  getters: {
    cart: (state: { cart: Cart }) => state.cart,
  },

  actions: {},

  mutations: {
    [ADD_TO_CART]: (state: { cart: Cart }, item: CartItem) => {
      for (const i of state.cart) {
        if (i.name === item.name) {
          for (const a of [...i.price.adjusted]) {
            const it = item.price.adjusted.find((b) => b.price === a.price);
            if (!it) item.price.adjusted.push(a);
            else {
              it.quantity += a.quantity;
              if (it.quantity > (i.limit || 999)) it.quantity = i.limit ? i.limit : 999;
              else if (it.quantity < 0) it.quantity = 0;
            }
          }
        } else state.cart.push(item);
      }
      /*
      for (const i of state.cart) {
        if (i.name === item.name) {
          for (const a of [...i.price.adjusted]) {
            if (item.price.adjusted.paid == a.paid) {
              const num = item.price.adjusted.quantity;
              let qty = a.quantity;
              const limit = item.limit || 999;
              qty = num + qty > limit ? limit : num + qty > 999 ? 999 : num + qty;
              a.quantity = qty;
              return;
            }
          }
          i.price.adjusted.push(item.price.adjusted);
          return;
        }
      }
      item.price.adjusted = [item.price.adjusted];
      state.cart.push(item);*/
    },

    [REMOVE_FROM_CART]: (state: { cart: Cart }, item: CartItem) => (state.cart = state.cart.filter((it) => it.name !== item.name)),

    [EDIT_IN_CART]: (state: { cart: Cart }, item: CartItem) => {
      const cartItem = state.cart.find((it) => it.name === item.name);
      if (!cartItem) return;
      for (const a of [...cartItem.price.adjusted]) {
        const it = item.price.adjusted.find((b) => b.price === a.price);
        if (!it) return;
        else {
          it.quantity += a.quantity;
          if (it.quantity > (cartItem.limit || 999)) it.quantity = cartItem.limit ? cartItem.limit : 999;
          else if (it.quantity < 0) it.quantity = 0;
        }
      }
      /*
        if (item.price.adjusted.price == a.price) {
          let num = item.price.adjusted.quantity;
          const limit = item.limit || 999;
          num = num < 0 ? 1 : num > limit ? limit : num > 999 ? 999 : num;
          a.quantity = num;
          return;
        }
      }
      cartItem.price.adjusted.push(item.price.adjusted);*/
    },

    [EMPTY_CART]: (state: { cart: Cart[] }) => (state.cart = []),
  },
};
