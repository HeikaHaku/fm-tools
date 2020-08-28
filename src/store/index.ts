import Vue from 'vue';
import Vuex from 'vuex';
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

Vue.use(Vuex);

const debug = process.env.NODE_ENV !== 'production';

export const RESET_STATE = 'RESET_STATE';

export default new Vuex.Store({
  plugins: [
    createPersistedState({
      storage: {
        getItem: (key) => ls.get(key),
        setItem: (key, value) => ls.set(key, value),
        removeItem: (key) => ls.remove(key),
      },
    }),
  ],
  state: { status: '' },
  mutations: {
    [RESET_STATE]: (state: { status: string }): void => {
      state.status = '';
    },
  },
  actions: {},
  getters: {},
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
