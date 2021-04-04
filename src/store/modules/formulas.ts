import { default as Axios } from 'axios';
import Vue from 'vue';
import { CHANGE_STATE, LOADING, SUCCESS, ERROR } from '..';
import { FORMULA_REQUEST, FORMULA_SUCCESS, FORMULA_ERROR, CREATE_FORMULA, DELETE_FORMULA, UPDATE_FORMULA, EVALUATE_FORMULA } from '../actions/formulas';

export default {
  state: () => ({
    formulas: [{}],
  }),

  getters: {
    getFormulas: (state: { formulas: any }) => state.formulas,
    getSortedFormulas: (state: { formulas: unknown[] }) =>
      [...(state.formulas as Array<unknown>)].sort((a, b) =>
        (a as { name: string }).name < (b as { name: string }).name ? -1 : (a as { name: string }).name > (b as { name: string }).name ? 1 : 0
      ),
  },

  actions: {
    [FORMULA_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.get('ep/all/formulas')
          .then((resp) => {
            commit(CHANGE_STATE, SUCCESS, { root: true });
            commit(FORMULA_SUCCESS, resp.data.formulas);
            resolve(resp);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),

    [CREATE_FORMULA]: (
      { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
      { formula, name }: { formula: string; name: string }
    ) => {
      commit(CHANGE_STATE, LOADING, { root: true });
      Axios.post('ep/new/formula', { formula: formula, name: name })
        .then(() => {
          commit(CHANGE_STATE, SUCCESS, { root: true });
          dispatch(FORMULA_REQUEST);
        })
        .catch((err) => {
          commit(CHANGE_STATE, ERROR, { root: true });
        });
    },

    [UPDATE_FORMULA]: (
      { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
      { formula, name }: { formula: string; name: string }
    ) => {
      commit(CHANGE_STATE, LOADING, { root: true });
      Axios.post(`ep/update/formula/${name}`, { formula: formula, name: name })
        .then(() => {
          commit(CHANGE_STATE, SUCCESS, { root: true });
          dispatch(FORMULA_REQUEST);
        })
        .catch((err) => {
          commit(CHANGE_STATE, ERROR, { root: true });
        });
    },

    [DELETE_FORMULA]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, formula: string) => {
      commit(CHANGE_STATE, LOADING, { root: true });
      Axios.delete(`ep/delete/formula/${formula}`)
        .then(() => {
          commit(CHANGE_STATE, SUCCESS, { root: true });
          dispatch(FORMULA_REQUEST);
        })
        .catch((err) => {
          commit(CHANGE_STATE, ERROR, { root: true });
        });
    },

    [EVALUATE_FORMULA]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, { formula, params }: { formula: string; params: unknown[] }) =>
      new Promise((resolve, reject) => {
        commit(CHANGE_STATE, LOADING, { root: true });
        Axios.post(`ep/calc/${formula}`, params)
          .then((resp) => {
            commit(FORMULA_SUCCESS);
            resolve(resp.data.result);
          })
          .catch((err) => {
            commit(CHANGE_STATE, ERROR, { root: true });
            reject(err);
          });
      }),
  },

  mutations: {
    [FORMULA_SUCCESS]: (state: { formulas: unknown[] }, resp?: unknown[]) => {
      if (!resp) return;
      state.formulas = resp;
    },
  },
};
