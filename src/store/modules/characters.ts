import { default as Axios } from 'axios';
import {
  NEW_CHARACTER,
  SET_ACTIVE_CHARACTER,
  SET_EDIT_CHARACTER,
  UPDATE_CHARACTER,
  SET_EDIT_PARTNER,
  NEW_PARTNER,
  UPDATE_PARTNER,
  DELETE_CHARACTER,
  DELETE_PARTNER,
  BUY_ITEMS,
  SELL_ITEM,
} from '../actions/characters';
import Vue from 'vue';
import { USER_REQUEST, USER_SUCCESS, USER_ERROR } from '../actions/user';

const state = {
  status: '',
  character: null,
  editCharacter: null,
  editPartner: null,
};

const getters = {
  getCharacter: (state: { character: unknown }): unknown => state.character,
  getEditCharacter: (state: { editCharacter: unknown }): unknown => state.editCharacter,
  getEditPartner: (state: { editPartner: unknown }): unknown => state.editPartner,
};

const actions = {
  [NEW_CHARACTER]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, character: unknown): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post('characters/new/character', character)
        .then((resp) => {
          commit(USER_SUCCESS);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
  [UPDATE_CHARACTER]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, character: unknown): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post(`characters/update/character/${(character as { _id: unknown })._id}`, character)
        .then((resp) => {
          commit(USER_SUCCESS);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
  [DELETE_CHARACTER]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, character: unknown): void => {
    commit(USER_REQUEST);
    Axios.delete(`characters/delete/character/${(character as { _id: unknown })._id}`)
      .then(() => {
        commit(USER_SUCCESS);
        if (((state.character as unknown) as { _id: string })?._id === (character as { _id: string })._id) commit(SET_ACTIVE_CHARACTER, null);
        dispatch(USER_REQUEST);
      })
      .catch((err) => {
        commit(USER_ERROR, err);
      });
  },
  [NEW_PARTNER]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { partner, character }: { partner: unknown; character: string }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post(`characters/new/partner/${character}`, partner)
        .then((resp) => {
          commit(USER_SUCCESS);
          commit(NEW_PARTNER, partner);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
  [UPDATE_PARTNER]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { partner, character }: { partner: unknown; character: string }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post(`characters/update/partner/${character}/${(partner as { _id: unknown })._id}`, partner)
        .then((resp) => {
          commit(USER_SUCCESS);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
  [DELETE_PARTNER]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { character, partner }: { character: string; partner: string }
  ): void => {
    commit(USER_REQUEST);
    Axios.delete(`characters/delete/partner/${character}/${partner}`)
      .then(() => {
        commit(USER_SUCCESS);
        commit(DELETE_PARTNER, partner);
        dispatch(USER_REQUEST);
      })
      .catch((err) => {
        commit(USER_ERROR, err);
      });
  },
  [BUY_ITEMS]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { character, cart, total }: { character: string; cart: unknown; total: unknown }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post(`characters/buy/items/${character}`, { cart: cart, total: total })
        .then((resp) => {
          commit(USER_SUCCESS);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
  [SELL_ITEM]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { character, item, quantity, price }: { character: string; item: unknown; quantity: number; price: number }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      Axios.post(`characters/sell/item/${character}`, { item: item, quantity: quantity, price: price })
        .then((resp) => {
          commit(USER_SUCCESS);
          dispatch(USER_REQUEST).then(() => resolve(resp.data));
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
};

const mutations = {
  [SET_ACTIVE_CHARACTER]: (state: { character: unknown }, character: unknown): void => {
    Vue.set(state, 'character', character);
  },
  [SET_EDIT_CHARACTER]: (state: { editCharacter: unknown }, character: unknown): void => {
    Vue.set(state, 'editCharacter', character);
  },
  [SET_EDIT_PARTNER]: (state: { editPartner: unknown }, partner: unknown): void => {
    Vue.set(state, 'editPartner', partner);
  },
  [NEW_PARTNER]: (state: { character: { _id: string; partners: unknown[] }; editCharacter: { _id: string; partners: unknown[] } }, partner: unknown): void => {
    state.editCharacter?.partners?.push(partner);
  },
  [DELETE_PARTNER]: (state: { character: { partners: { _id: string }[] } }, partner: { _id: string }): void => {
    state.character.partners = state.character.partners.filter((prtnr) => prtnr._id !== partner._id);
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
