import { WEALTHIEST, MEMBERS, STAFF, POPULAR_ITEMS, CHANGE_STATE, LOADING, ERROR, SUCCESS } from '../actions';
import Axios from 'axios';
import { Item, User } from '@fm-tools/core';

export default {
  state: () => ({
    wealthiest: [] as User[],
    members: [] as User[],
    staff: [] as User[],
    popularItems: [] as Item[],
  }),

  getters: {
    wealthiest: (state: { wealthiest: User[] }) => state.wealthiest,
    members: (state: { members: User[] }) => state.members,
    staff: (state: { staff: User[] }) => state.staff,
    popularItems: (state: { popularItems: Item[] }) => state.popularItems,
  },

  actions: {
    [WEALTHIEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, limit?: number) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.get(`/api/stats/wealthiest${limit ? `/${limit}` : ''}`)
          .then((res) => {
            commit(CHANGE_STATE, SUCCESS, { root: true });
            commit(WEALTHIEST, res.data);
            resolve(res);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),

    [MEMBERS]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.get('/api/stats/members')
          .then((res) => {
            commit(CHANGE_STATE, SUCCESS, { root: true });
            commit(MEMBERS, res.data);
            resolve(res);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),

    [STAFF]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.get('/api/stats/staff')
          .then((res) => {
            commit(CHANGE_STATE, SUCCESS, { root: true });
            commit(STAFF, res.data);
            resolve(res);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),

    [POPULAR_ITEMS]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.get('/api/stats/items/popular')
          .then((res) => {
            commit(CHANGE_STATE, SUCCESS, { root: true });
            commit(POPULAR_ITEMS, res.data);
            resolve(res);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),
  },

  mutations: {
    [WEALTHIEST]: (state: { wealthiest: User[] }, users: User[]) => (state.wealthiest = users),
    [MEMBERS]: (state: { members: User[] }, users: User[]) => (state.members = users),
    [STAFF]: (state: { staff: User[] }, users: User[]) => (state.staff = users),
    [POPULAR_ITEMS]: (state: { popularItems: Item[] }, items: Item[]) => (state.popularItems = items),
  },
};
