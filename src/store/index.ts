import Vue from 'vue';
import Vuex from 'vuex';
import createPersistedState from 'vuex-persistedstate';
import SecureLS from 'secure-ls';
const ls = new SecureLS({ isCompression: false });
import user from './modules/user';
import auth from './modules/auth';
import admin from './modules/admin';
import formulas from './modules/formulas';
import powerLevels from './modules/power-levels';

Vue.use(Vuex);

const debug = process.env.NODE_ENV !== 'production';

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
  state: { packageVersion: process.env.PACKAGE_VERSION || '0.0.0' },
  mutations: {},
  actions: {},
  getters: { appVersion: (state) => state.packageVersion },
  modules: {
    user,
    auth,
    admin,
    formulas,
    powerLevels,
  },
  strict: debug,
});
