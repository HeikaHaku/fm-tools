import { default as Axios } from 'axios';
import Vue from 'vue';
import { FORMULA_REQUEST, FORMULA_SUCCESS, FORMULA_ERROR, CREATE_FORMULA, DELETE_FORMULA, UPDATE_FORMULA, EVALUATE_FORMULA } from '../actions/formulas';

const state = {
  status: '',
  formulas: [{}],
};

const getters = {
  getFormulas: (state: { formulas: unknown[] }): unknown[] => state.formulas,
  getSortedFormulas: (state: { formulas: [{ name: string }] }): unknown[] => {
    return [...(state.formulas as Array<unknown>)].sort((a, b) =>
      (a as { name: string }).name < (b as { name: string }).name ? -1 : (a as { name: string }).name > (b as { name: string }).name ? 1 : 0
    );
  },
  getFormulaStatus: (state: { status?: unknown }): unknown => state.status,
};

const actions = {
  [FORMULA_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(FORMULA_REQUEST);
      Axios.get('ep/all/formulas')
        .then((resp) => {
          commit(FORMULA_SUCCESS, resp.data.formulas);
          resolve(resp);
        })
        .catch((err) => {
          commit(FORMULA_ERROR, err);
          reject(err);
        });
    }),
  [CREATE_FORMULA]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { formula, name }: { formula: string; name: string }
  ): void => {
    commit(FORMULA_REQUEST);
    Axios.post('ep/new/formula', { formula: formula, name: name })
      .then(() => {
        commit(FORMULA_SUCCESS);
        dispatch(FORMULA_REQUEST);
      })
      .catch((err) => {
        commit(FORMULA_ERROR, err);
      });
  },
  [UPDATE_FORMULA]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { formula, name }: { formula: string; name: string }
  ): void => {
    commit(FORMULA_REQUEST);
    Axios.post(`ep/update/formula/${name}`, { formula: formula, name: name })
      .then(() => {
        commit(FORMULA_SUCCESS);
        dispatch(FORMULA_REQUEST);
      })
      .catch((err) => {
        commit(FORMULA_ERROR, err);
      });
  },
  [DELETE_FORMULA]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, formula: string): void => {
    commit(FORMULA_REQUEST);
    Axios.delete(`ep/delete/formula/${formula}`)
      .then(() => {
        commit(FORMULA_SUCCESS);
        dispatch(FORMULA_REQUEST);
      })
      .catch((err) => {
        commit(FORMULA_ERROR, err);
      });
  },
  [EVALUATE_FORMULA]: (
    { commit }: { commit: CallableFunction; dispatch: CallableFunction },
    { formula, params }: { formula: string; params: unknown[] }
  ): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(FORMULA_REQUEST);
      Axios.post(`ep/calc/${formula}`, params)
        .then((resp) => {
          commit(FORMULA_SUCCESS);
          resolve(resp.data.result);
        })
        .catch((err) => {
          commit(FORMULA_ERROR);
          reject(err);
        });
    }),
};

const mutations = {
  [FORMULA_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [FORMULA_SUCCESS]: (state: { status: string }, resp?: unknown[]): void => {
    state.status = 'success';
    if (!resp) return;
    Vue.set(state, 'formulas', resp);
  },
  [FORMULA_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
