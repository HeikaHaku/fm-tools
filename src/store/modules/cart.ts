import { Cart } from 'fm-tools';
//import { Cart } from '@/types';
import { ADD_TO_CART, REMOVE_FROM_CART, EDIT_IN_CART, EMPTY_CART } from '../actions';

export default {
  state: () => ({
    cart: [] as Cart,
  }),

  getters: {
    cart: (state: { cart: any }) => state.cart,
  },

  actions: {},

  mutations: {
    [ADD_TO_CART]: (state: { cart: any[] }, item: { name: any; price: { adjusted: any }; limit: number }) => {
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
      state.cart.push(item);
    },

    [REMOVE_FROM_CART]: (state: { cart: any[] }, item: { name: any }) => (state.cart = state.cart.filter((it: { name: any }) => it.name !== item.name)),

    [EDIT_IN_CART]: (state: { cart: any[] }, item: { name: any; price: { adjusted: { paid: any; quantity: any } }; limit: number }) => {
      const cartItem = state.cart.find((it: { name: any }) => it.name === item.name);
      if (!cartItem) return;
      for (const a of [...cartItem.price.adjusted]) {
        if (item.price.adjusted.paid == a.paid) {
          let num = item.price.adjusted.quantity;
          const limit = item.limit || 999;
          num = num < 0 ? 1 : num > limit ? limit : num > 999 ? 999 : num;
          a.quantity = num;
          return;
        }
      }
      cartItem.price.adjusted.push(item.price.adjusted);
    },

    [EMPTY_CART]: (state: { cart: never[] }) => (state.cart = []),
  },
};
