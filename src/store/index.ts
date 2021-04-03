import { createStore } from 'vuex';
import createPersistedState from 'vuex-persistedstate';
import SecureLS from 'secure-ls';
const ls = new SecureLS({ isCompression: false });
import version from './modules/version';
import user from './modules/user';
import auth from './modules/auth';
import admin from './modules/admin';
import classes from './modules/classes';
import formulas from './modules/formulas';
import powerLevels from './modules/power-levels';
import shops from './modules/shops';
import cart from './modules/cart';
import characters from './modules/characters';
import nav from './modules/nav';

const debug = process.env.NODE_ENV !== 'production';

export const CHANGE_STATE = 'CHANGE_STATE';
export const LOADING = 'loading';
export const SUCCESS = 'success';
export const ERROR = 'error';

export default createStore({
  plugins: [
    createPersistedState({
      storage: {
        getItem: (key) => ls.get(key),
        setItem: (key, value) => ls.set(key, value),
        removeItem: (key) => ls.remove(key),
      },
    }),
  ],
  state() {
    return { status: '' };
  },
  mutations: {
    [CHANGE_STATE]: (state: { status: string }, status: string = ''): void => {
      state.status = status;
    },
  },
  actions: {
    [CHANGE_STATE]: ({ state, commit }, value) => {
      commit(CHANGE_STATE, value);
    },
  },
  getters: {
    status(state): string {
      return state.status;
    },
  },
  modules: {
    version,
    user,
    auth,
    admin,
    formulas,
    powerLevels,
    classes,
    shops,
    cart,
    characters,
    nav,
  },
  strict: debug,
});
