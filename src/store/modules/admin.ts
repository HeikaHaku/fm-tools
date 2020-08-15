import { default as Axios } from 'axios';
import {
  ADMIN_USER_REQUEST,
  ADMIN_USER_SUCCESS,
  ADMIN_USER_ERROR,
  ADMIN_USER_DELETE,
  ADMIN_UPDATE_USER,
  ADMIN_UPDATE_SUCCESS,
  ADMIN_UPDATE_ERROR,
} from '../actions/admin';
import Vue from 'vue';

const state = {
  status: '',
  user: '',
};

const getters = {
  getUser: (state: { user: unknown }): unknown => state.user,
  getAdminStatus: (state: { status?: unknown }): unknown => state.status,
};

const actions = {
  [ADMIN_USER_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, username: string): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.get(`admin/user/${username}`)
        .then((resp) => {
          const user = resp.data.user;
          commit(ADMIN_USER_SUCCESS, user);
          resolve(resp);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [ADMIN_USER_DELETE]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): void => commit(ADMIN_USER_DELETE),
  [ADMIN_UPDATE_USER]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { username, user }: { username: string; user: { name: string } }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_UPDATE_USER);
      Axios.post(`admin/user/update/${username}`, user)
        .then((resp) => {
          const user = resp.data.user;
          commit(ADMIN_UPDATE_SUCCESS, user);
          resolve(resp);
        })
        .catch((err) => {
          commit(ADMIN_UPDATE_ERROR, err);
          reject(err);
        });
    }),
};

const mutations = {
  [ADMIN_USER_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [ADMIN_USER_SUCCESS]: (state: { status: string; user: unknown }, user: unknown): void => {
    state.status = 'success';
    Vue.set(state, 'user', user);
  },
  [ADMIN_USER_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
  [ADMIN_USER_DELETE]: (state: { status: string }): void => {
    state.status = 'deleting';
    Vue.set(state, 'user', { name: '', email: '', role: '' });
  },
  [ADMIN_UPDATE_USER]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [ADMIN_UPDATE_SUCCESS]: (state: { status: string; user: unknown }, user: unknown): void => {
    state.status = 'success';
    state.user = user;
  },
  [ADMIN_UPDATE_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
