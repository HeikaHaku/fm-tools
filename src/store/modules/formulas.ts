import { default as Axios } from 'axios';
import Vue from 'vue';
import { FORMULA_REQUEST, FORMULA_SUCCESS, FORMULA_ERROR, CREATE_FORMULA, DELETE_FORMULA, UPDATE_FORMULA } from '../actions/formulas';

const state = {
  status: '',
  formulas: [{}],
  formula: '',
};

const getters = {
  getFormulas: (state: { formulas: unknown[] }): unknown[] => state.formulas,
  getFormula: (state: { formula: unknown }): unknown => state.formula,
  getSortedFormulas: (state: { formulas: [{ name: string }] }): unknown[] => {
    return [...(state.formulas as Array<unknown>)].sort((a: unknown, b: unknown) => {
      const aname = (a as { name: string }).name;
      const bname = (b as { name: string }).name;
      return aname < bname ? -1 : aname > bname ? 1 : 0;
    });
  },
};

const actions = {
  [FORMULA_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }, formula?: string): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(FORMULA_REQUEST);
      Axios.get(formula ? `ep/formula/${formula}` : 'ep/all')
        .then((resp) => {
          let func;
          let funcs;
          if (resp.data.formula) func = resp.data.formula;
          if (resp.data.formulas) funcs = resp.data.formulas;
          commit(FORMULA_SUCCESS, func || funcs);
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
    Axios.post('ep/new', { formula: formula, name: name })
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
    Axios.post(`ep/update/${name}`, { formula: formula, name: name })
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
    Axios.delete(`ep/delete/${formula}`)
      .then(() => {
        commit(FORMULA_SUCCESS);
        dispatch(FORMULA_REQUEST);
      })
      .catch((err) => {
        commit(FORMULA_ERROR, err);
      });
  },
};

const mutations = {
  [FORMULA_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [FORMULA_SUCCESS]: (state: { status: string }, resp: unknown | unknown[]): void => {
    state.status = 'success';
    if (!resp) return;
    if (Array.isArray(resp)) Vue.set(state, 'formulas', resp);
    else Vue.set(state, 'formula', resp);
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
