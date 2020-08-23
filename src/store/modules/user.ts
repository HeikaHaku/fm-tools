import { USER_REQUEST, USER_ERROR, USER_SUCCESS, USER_CREATE, USER_REQUEST_ALL } from '../actions/user';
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
  getCharacters: (state: { profile: unknown }): unknown => (state.profile as { characters: unknown[] }).characters,
};

const actions = {
  [USER_REQUEST]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }): void => {
    commit(USER_REQUEST);
    axios
      .get('user/me')
      .then((resp) => {
        const token = resp.data.token;
        if (token) {
          setToken(token);
          ls.set('user-token', token);
        }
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
          commit(USER_SUCCESS);
          dispatch(AUTH_REQUEST, user);
          resolve(resp);
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          ls.remove('user-token');
          ls.remove('jwt');
          reject(err);
        });
    }),
  [USER_REQUEST_ALL]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(USER_REQUEST);
      axios
        .get('user/all/users')
        .then((resp) => {
          commit(USER_SUCCESS);
          resolve(resp.data.users);
        })
        .catch((err) => {
          commit(USER_ERROR, err);
          reject(err);
        });
    }),
};

const mutations = {
  [USER_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [USER_SUCCESS]: (state: { status: string; profile: { characters: { _id: string }[] }; character: { _id: string } }, resp?: { token?: unknown }): void => {
    state.status = 'success';
    if (resp) {
      Vue.set(state, 'profile', resp);
      if (state.character) {
        const character = state.profile.characters.find((character) => character._id === state.character._id);
        if (character) state.character = character;
      }
    }
    if (resp && resp.token) Vue.set(state, 'token', resp.token);
  },
  [USER_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
  [USER_CREATE]: (state: { status: string }): void => {
    state.status = 'loading';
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
