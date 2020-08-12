import { USER_REQUEST, USER_ERROR, USER_SUCCESS, USER_CREATE, USER_CREATE_SUCCESS, USER_CREATE_ERROR } from '../actions/user';
//import apiCall
import axios from 'axios';
import Vue from 'vue';
import { AUTH_LOGOUT, AUTH_REQUEST } from '../actions/auth';
import SecureLS from 'secure-ls';
import { setToken } from '@/plugins/axios';
const ls = new SecureLS({ isCompression: false });

const state = {
  status: '',
  profile: {},
};

const getters = {
  getProfile: (state: { profile: unknown }): unknown => state.profile,
  isProfileLoaded: (state: { profile: { name: unknown } }): boolean => !!state.profile.name,
};

const actions = {
  [USER_REQUEST]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }): void => {
    commit(USER_REQUEST);
    axios
      .get('user/me')
      .then((resp) => {
        commit(USER_SUCCESS, resp.data);
      })
      .catch(() => {
        commit(USER_ERROR);
        dispatch(AUTH_LOGOUT);
      });
  },
  [USER_CREATE]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, user: unknown): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_CREATE);
      axios
        .post('user/register', user)
        .then((resp) => {
          const token = resp.data.token;
          setToken(token);
          ls.set('user-token', token);
          commit(USER_CREATE_SUCCESS, token);
          dispatch(AUTH_REQUEST, user);
          resolve(resp);
        })
        .catch((err) => {
          commit(USER_CREATE_ERROR, err);
          ls.remove('user-token');
          ls.remove('jwt');
          reject(err);
        });
    }),
};

const mutations = {
  [USER_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [USER_SUCCESS]: (state: { status: string }, resp: unknown): void => {
    state.status = 'success';
    Vue.set(state, 'profile', resp);
  },
  [USER_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
  [USER_CREATE]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [USER_CREATE_SUCCESS]: (state: { status: string; token: unknown }, token: unknown): void => {
    state.status = 'success';
    state.token = token;
  },
  [USER_CREATE_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
  [AUTH_LOGOUT]: (state: { profile: unknown }): void => {
    state.profile = {};
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
