import { USER_REQUEST, USER_SUCCESS, USER_CREATE, USER_REQUEST_ALL } from '../actions/user';
//import apiCall
import axios from 'axios';
import { AUTH_LOGOUT, AUTH_REQUEST } from '../actions/auth';
import SecureLS from 'secure-ls';
import { setToken } from '@/plugins/axios';
import { LOADING, ERROR, SUCCESS, CHANGE_STATE } from '..';
const ls = new SecureLS({ isCompression: false });

export default {
  state: () => ({
    profile: {},
    token: {},
  }),

  getters: {
    getProfile: (state: { profile: unknown }) => state.profile,
    isProfileLoaded: (state: { profile: { name: unknown } }) => !!state.profile.name,
    getCharacters: (state: { profile: unknown }) => (state.profile as { characters: unknown[] }).characters,
  },

  actions: {
    [USER_REQUEST]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }): void => {
      commit(CHANGE_STATE, LOADING, { root: true });
      axios
        .get('user/me')
        .then((resp) => {
          const token = resp.data.token;
          if (token) {
            setToken(token);
            ls.set('user-token', token);
          }
          commit(USER_SUCCESS, resp.data);
          commit(CHANGE_STATE, SUCCESS, { root: true });
        })
        .catch(() => {
          commit(CHANGE_STATE, ERROR, { root: true });
          dispatch(AUTH_LOGOUT);
        });
    },
  },

  [USER_CREATE]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, user: unknown): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(CHANGE_STATE, LOADING, { root: true });
      axios
        .post('user/register', user)
        .then((resp) => {
          const token = resp.data.token;
          setToken(token);
          ls.set('user-token', token);
          commit(CHANGE_STATE, SUCCESS, { root: true });
          dispatch(AUTH_REQUEST, user);
          resolve(resp);
        })
        .catch((err) => {
          commit(CHANGE_STATE, ERROR, { root: true });
          //commit(USER_ERROR, err);
          ls.remove('user-token');
          ls.remove('jwt');
          reject(err);
        });
    }),

  [USER_REQUEST_ALL]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(CHANGE_STATE, LOADING, { root: true });
      axios
        .get('user/all/users')
        .then((resp) => {
          commit(CHANGE_STATE, SUCCESS, { root: true });
          resolve(resp.data.users);
        })
        .catch((err) => {
          commit(CHANGE_STATE, ERROR, { root: true });
          //commit(USER_ERROR, err);
          reject(err);
        });
    }),

  mutations: {
    [USER_SUCCESS]: (state: { profile: { characters: any[] }; character: { _id: any }; token: any }, resp?: any): void => {
      state.profile = resp;
      if (state.character) {
        const character = state.profile.characters.find((character) => character._id === state.character._id);
        if (character) state.character = character;
      }
      if (resp?.token) state.token = resp.token;
    },

    [AUTH_LOGOUT]: (state: { profile: unknown }): void => {
      state.profile = {};
    },
  },
};
