import {
  SHOP_REQUEST,
  SHOP_SUCCESS,
  SHOP_ERROR,
  CREATE_SHOP,
  UPDATE_SHOP,
  DELETE_SHOP,
  CREATE_SHOP_ITEM,
  UPDATE_SHOP_ITEM,
  DELETE_SHOP_ITEM,
  UPLOAD_SHOP_JSON,
} from '../actions/shops';
import { default as Axios } from 'axios';
import Vue from 'vue';

const state = {
  status: '',
  shops: [{}],
  shop: {},
};

const getters = {
  getShop: (state: { shop: unknown }): unknown => state.shop,
  getShops: (state: { shops: unknown[] }): unknown[] => state.shops,
  getShopStatus: (state: { status?: unknown }): unknown => state.status,
  getSortedShops: (state: { shops: { name: string }[] }): unknown[] =>
    [...state.shops].sort((a, b) => {
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    }),
  getSortedInventory: (state: { shop: { inventory: { name: string }[] } }): unknown =>
    [...state.shop.inventory].sort((a, b) => {
      return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
    }),
};

const actions = {
  [SHOP_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, shop?: string): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(SHOP_REQUEST);
      Axios.get(shop ? `shop/shop/${shop}` : 'shop/all/shops')
        .then((resp) => {
          commit(SHOP_SUCCESS, shop ? resp.data.shop : resp.data.shops);
          resolve(resp);
        })
        .catch((err) => {
          commit(SHOP_ERROR, err);
          reject(err);
        });
    }),
  [CREATE_SHOP]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, shop: unknown): void => {
    commit(SHOP_REQUEST);
    Axios.post('shop/new/shop', shop)
      .then(() => {
        commit(SHOP_SUCCESS);
        dispatch(SHOP_REQUEST);
      })
      .catch((err) => {
        commit(SHOP_ERROR, err);
      });
  },
  [UPDATE_SHOP]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, { shop, name }: { shop: unknown; name: string }): void => {
    commit(SHOP_REQUEST);
    Axios.post(`shop/update/shop/${name}`, shop)
      .then(() => {
        commit(SHOP_SUCCESS);
        dispatch(SHOP_REQUEST);
      })
      .catch((err) => {
        commit(SHOP_ERROR, err);
      });
  },
  [DELETE_SHOP]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, name: string): Promise<void> =>
    new Promise((resolve, reject) => {
      commit(SHOP_REQUEST);
      Axios.delete(`shop/delete/shop/${name}`)
        .then(() => {
          commit(SHOP_SUCCESS);
          dispatch(SHOP_REQUEST).then(() => resolve());
        })
        .catch((err) => {
          commit(SHOP_ERROR, err);
          reject(err);
        });
    }),
  [CREATE_SHOP_ITEM]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { shop, item }: { shop: string; item: unknown }
  ): void => {
    commit(SHOP_REQUEST);
    Axios.post(`shop/new/item/${shop}`, item)
      .then(() => {
        commit(SHOP_SUCCESS);
        dispatch(SHOP_REQUEST);
      })
      .catch((err) => {
        commit(SHOP_ERROR, err);
      });
  },
  [UPDATE_SHOP_ITEM]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { item, shop, name }: { item: unknown; shop: string; name: string }
  ): void => {
    commit(SHOP_REQUEST);
    Axios.post(`shop/update/item/${shop}/${name}`, item)
      .then(() => {
        commit(SHOP_SUCCESS);
        dispatch(SHOP_REQUEST);
      })
      .catch((err) => {
        commit(SHOP_ERROR, err);
      });
  },
  [DELETE_SHOP_ITEM]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { shop, name }: { shop: string; name: string }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(SHOP_REQUEST);
      Axios.delete(`shop/delete/item/${shop}/${name}`)
        .then(() => {
          commit(SHOP_SUCCESS);
          dispatch(SHOP_REQUEST).then(() => resolve());
        })
        .catch((err) => {
          commit(SHOP_ERROR, err);
          reject(err);
        });
    }),
  [UPLOAD_SHOP_JSON]: async ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<void> => {
    commit(SHOP_REQUEST);
    const json = await (await import('@/models/shops.json')).shopList;
    console.log(json);
    Axios.post('shop/upload', json)
      .then(() => {
        commit(SHOP_SUCCESS);
        dispatch(SHOP_REQUEST);
      })
      .catch((err) => {
        commit(SHOP_ERROR, err);
      });
  },
};

const mutations = {
  [SHOP_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [SHOP_SUCCESS]: (state: { status: string }, resp?: unknown): void => {
    state.status = 'success';
    if (!resp) return;
    if (Array.isArray(resp)) {
      Vue.set(state, 'shops', resp);
      Vue.set(state, 'shop', {});
    } else Vue.set(state, 'shop', resp);
  },
  [SHOP_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
