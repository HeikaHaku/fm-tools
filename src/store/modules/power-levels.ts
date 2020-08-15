import { default as Axios } from 'axios';
import Vue from 'vue';
import {
  POWER_LEVEL_REQUEST,
  POWER_LEVEL_SUCCESS,
  POWER_LEVEL_ERROR,
  CREATE_POWER_LEVEL,
  DELETE_POWER_LEVEL,
  UPDATE_POWER_LEVEL,
} from '../actions/power-levels';

const state = {
  status: '',
  powerLevels: [{}],
};

const getters = {
  getPowerLevels: (state: { powerLevels: unknown[] }): unknown[] => state.powerLevels,
  getSortedPLs: (state: { powerLevels: [{ name: string }] }): unknown[] => {
    return [...(state.powerLevels as Array<unknown>)].sort((a, b) => {
      return (a as { value: number }).value < (b as { value: number }).value ? -1 : (a as { value: number }).value > (b as { value: number }).value ? 1 : 0;
    });
  },
  getPLStatus: (state: { status?: unknown }): unknown => state.status,
};

const actions = {
  [POWER_LEVEL_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(POWER_LEVEL_REQUEST);
      Axios.get('ep/all/pls')
        .then((resp) => {
          commit(POWER_LEVEL_SUCCESS, resp.data.pls);
          resolve(resp);
        })
        .catch((err) => {
          commit(POWER_LEVEL_ERROR, err);
          reject(err);
        });
    }),
  [CREATE_POWER_LEVEL]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, pl: unknown): void => {
    commit(POWER_LEVEL_REQUEST);
    console.log(pl);
    Axios.post('ep/new/pl', pl)
      .then(() => {
        commit(POWER_LEVEL_SUCCESS);
        dispatch(POWER_LEVEL_REQUEST);
      })
      .catch((err) => {
        commit(POWER_LEVEL_ERROR, err);
      });
  },
  [UPDATE_POWER_LEVEL]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, pl: unknown): void => {
    commit(POWER_LEVEL_REQUEST);
    Axios.post(`ep/update/pl/${name}`, pl)
      .then(() => {
        commit(POWER_LEVEL_SUCCESS);
        dispatch(POWER_LEVEL_REQUEST);
      })
      .catch((err) => {
        commit(POWER_LEVEL_ERROR, err);
      });
  },
  [DELETE_POWER_LEVEL]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, powerLevel: string): void => {
    commit(POWER_LEVEL_REQUEST);
    Axios.delete(`ep/delete/pl/${powerLevel}`)
      .then(() => {
        commit(POWER_LEVEL_SUCCESS);
        dispatch(POWER_LEVEL_REQUEST);
      })
      .catch((err) => {
        commit(POWER_LEVEL_ERROR, err);
      });
  },
};

const mutations = {
  [POWER_LEVEL_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [POWER_LEVEL_SUCCESS]: (state: { status: string }, resp: unknown | unknown[]): void => {
    state.status = 'success';
    if (!resp) return;
    Vue.set(state, 'powerLevels', resp);
  },
  [POWER_LEVEL_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
