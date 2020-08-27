import { default as Axios } from 'axios';
import {
  ADMIN_USER_REQUEST,
  ADMIN_USER_SUCCESS,
  ADMIN_USER_ERROR,
  ADMIN_UPDATE_USER,
  ADMIN_UPDATE_CHARACTER,
  ADMIN_UPDATE_PARTNER,
  ADMIN_NEW_CHARACTER,
  ADMIN_NEW_PARTNER,
  FETCH_AUDITS,
} from '../actions/admin';

const state = {
  status: '',
};

const getters = {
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
  [ADMIN_UPDATE_USER]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, user: { name: string }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.post(`admin/user/update/${user.name}`, user)
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [ADMIN_NEW_CHARACTER]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { user, character }: { user: { name: string }; character: unknown }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.post(`/characters/create/new/character/${user.name}`, character)
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp.data);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [ADMIN_UPDATE_CHARACTER]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { user, character }: { user: { name: string }; character: { _id: string } }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.post(`/characters/modify/character/${user.name}/${character._id}`, character)
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp.data);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [ADMIN_UPDATE_PARTNER]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { user, character, partner }: { user: { name: string }; character: { _id: string }; partner: { _id: string } }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.post(`/characters/modify/partner/${user.name}/${character._id}/${partner._id}`, partner)
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp.data);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [ADMIN_NEW_PARTNER]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { user, character, partner }: { user: { name: string }; character: { _id: string }; partner: unknown }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.post(`/characters/create/new/partner/${user.name}/${character._id}`, partner)
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp.data);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
  [FETCH_AUDITS]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(ADMIN_USER_REQUEST);
      Axios.get('admin/all/audits')
        .then((resp) => {
          commit(ADMIN_USER_SUCCESS);
          resolve(resp.data);
        })
        .catch((err) => {
          commit(ADMIN_USER_ERROR, err);
          reject(err);
        });
    }),
};

const mutations = {
  [ADMIN_USER_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [ADMIN_USER_SUCCESS]: (state: { status: string; user: unknown }): void => {
    state.status = 'success';
  },
  [ADMIN_USER_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
