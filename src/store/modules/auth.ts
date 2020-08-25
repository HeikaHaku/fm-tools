import {
  AUTH_REQUEST,
  AUTH_ERROR,
  AUTH_SUCCESS,
  AUTH_LOGOUT,
  RESET_PASSWORD,
  VERIFY_RESET_PASSWORD,
  CHANGE_PASSWORD,
  CHANGE_EMAIL,
  VERIFY_CHANGE_EMAIL,
} from '../actions/auth';
import { USER_REQUEST } from '../actions/user';
import { default as Axios } from 'axios';
import SecureLS from 'secure-ls';
import { setToken } from '@/plugins/axios';
import { EMPTY_CART } from '../actions/cart';
const ls = new SecureLS({ isCompression: false });
import Vue from 'vue';

const state = {
  token: ls.get('user-token') || '',
  status: '',
  hasLoadedOnce: false,
};

const getters = {
  isAuthenticated: (state: { token?: unknown }): boolean => !!state.token,
  authStatus: (state: { status?: unknown }): unknown => state.status,
};

const actions = {
  [AUTH_REQUEST]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, user: unknown): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('user/login', user)
        .then((resp) => {
          const token = resp.data.token;
          setToken(token);
          ls.set('user-token', token);
          commit(AUTH_SUCCESS, token);
          dispatch(USER_REQUEST);
          resolve(resp);
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          ls.remove('user-token');
          ls.remove('jwt');
          reject(err);
        });
    }),
  [AUTH_LOGOUT]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve) => {
      commit(AUTH_LOGOUT);
      ls.remove('user-token');
      ls.remove('jwt');
      sessionStorage.clear();
      commit(EMPTY_CART);
      resolve();
    }),
  [RESET_PASSWORD]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, username: string): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('reset/password', { username: username })
        .then((resp) => {
          commit(AUTH_SUCCESS);
          resolve(resp);
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          reject(err);
        });
    }),
  [VERIFY_RESET_PASSWORD]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { username, token, password }: { username: string; token: string; password: string }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('reset/verify/password', { username: username, token: token, password: password })
        .then((resp) => {
          commit(AUTH_SUCCESS);
          resolve(resp);
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          reject(err);
        });
    }),
  [CHANGE_PASSWORD]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { password, new_password }: { password: string; new_password: string }
  ): Promise<void> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('user/change/password', { password: password, new_password: new_password })
        .then(() => {
          commit(AUTH_SUCCESS);
          resolve();
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          reject(err);
        });
    }),
  [CHANGE_EMAIL]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { password, new_email }: { password: string; new_email: string }
  ): Promise<void> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('user/change/email', { password: password, new_email: new_email })
        .then(() => {
          commit(AUTH_SUCCESS);
          resolve();
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          reject(err);
        });
    }),
  [VERIFY_CHANGE_EMAIL]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { username, token }: { username: string; token: string }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(AUTH_REQUEST);
      Axios.post('user/verify/change/email', { username: username, token: token })
        .then((resp) => {
          commit(AUTH_SUCCESS);
          resolve(resp);
        })
        .catch((err) => {
          commit(AUTH_ERROR, err);
          reject(err);
        });
    }),
};

const mutations = {
  [AUTH_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [AUTH_SUCCESS]: (state: { status: string; token: unknown }, token?: unknown): void => {
    state.status = 'success';
    if (token) Vue.set(state, 'token', token);
  },
  [AUTH_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
  [AUTH_LOGOUT]: (state: { token: unknown }): void => {
    state.token = '';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
