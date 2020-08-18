import { ADD_TO_CART, REMOVE_FROM_CART, EDIT_IN_CART, EMPTY_CART } from '../actions/cart';

const state = {
  status: '',
  cart: [],
};

const getters = {
  getCart: (state: {
    cart: {
      name: string;
      description: string;
      price: { base: number; adjusted: { paid: number; quantity: number }[]; currency: string };
      image?: string;
      type: string;
      restriction?: string;
      limit: number;
    }[];
  }): unknown[] => state.cart,
};

const actions = {};

const mutations = {
  [ADD_TO_CART]: (
    state: { status: string; cart: unknown[] },
    item: { name: string; price: { base: number; adjusted: { quantity: number; paid: number } }; limit: number }
  ): void => {
    //state.cart.push(item);
    //Vue.set(state, 'cart', state.cart);
    for (const i of state.cart as { name: string; price: { base: number; adjusted: { quantity: number; paid: number }[] } }[]) {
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
    ((item.price.adjusted as unknown) as { quantity: number; paid: number }[]) = [item.price.adjusted];
    state.cart.push(item);
  },
  [REMOVE_FROM_CART]: (state: { status: string; cart: { name: string }[] }, item: { name: string }): void => {
    state.cart = state.cart.filter((it: { name: string }) => it.name !== item.name);
  },
  [EDIT_IN_CART]: (
    state: { status: string; cart: { name: string; price: { base: number; adjusted: { quantity: number; paid: number }[] } }[] },
    item: { name: string; price: { base: number; adjusted: { quantity: number; paid: number } }; limit: number }
  ): void => {
    const cartItem = state.cart.find((it: { name: string }) => it.name === item.name);
    if (!cartItem) return;
    console.log(cartItem, item);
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
  [EMPTY_CART]: (state: { status: string; cart: unknown[] }): void => {
    state.cart = [];
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
