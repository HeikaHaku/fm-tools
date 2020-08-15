import { default as Axios } from 'axios';
import Vue from 'vue';
import {
  CLASS_REQUEST,
  CLASS_SUCCESS,
  CLASS_ERROR,
  CREATE_CLASS,
  UPDATE_CLASS,
  DELETE_CLASS,
  DELETE_SUBCLASS,
  UPDATE_SUBCLASS,
  CREATE_SUBCLASS,
  MOVE_SUBCLASS,
} from '../actions/classes';

const state = {
  status: '',
  classes: [{}],
};

const getters = {
  getClasses: (state: { classes: unknown[] }): unknown[] => state.classes,
  getClassStatus: (state: { status?: unknown }): unknown => state.status,
};

const actions = {
  [CLASS_REQUEST]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): Promise<unknown> =>
    new Promise((resolve, reject) => {
      commit(CLASS_REQUEST);
      Axios.get('ca/all/classes')
        .then((resp) => {
          commit(CLASS_SUCCESS, resp.data.classes);
          resolve(resp);
        })
        .catch((err) => {
          commit(CLASS_ERROR, err);
          reject(err);
        });
    }),
  [CREATE_CLASS]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, cls: unknown): void => {
    commit(CLASS_REQUEST);
    Axios.post('ca/new/class', cls)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [UPDATE_CLASS]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, { cls, name }: { cls: unknown; name: string }): void => {
    commit(CLASS_REQUEST);
    Axios.post(`ca/update/class/${name}`, cls)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [DELETE_CLASS]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, cls: string): void => {
    commit(CLASS_REQUEST);
    Axios.delete(`ca/delete/class/${cls}`)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [CREATE_SUBCLASS]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { cls, subclass }: { cls: string; subclass: unknown }
  ): void => {
    commit(CLASS_REQUEST);
    Axios.post(`ca/new/subclass/${cls}`, subclass)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [UPDATE_SUBCLASS]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { subclass, cls, name }: { subclass: unknown; cls: string; name: string }
  ): void => {
    commit(CLASS_REQUEST);
    Axios.post(`ca/update/subclass/${cls}/${name}`, subclass)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [DELETE_SUBCLASS]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { cls, subclass }: { cls: string; subclass: string }
  ): void => {
    commit(CLASS_REQUEST);
    Axios.delete(`ca/delete/subclass/${cls}/${subclass}`)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
  [MOVE_SUBCLASS]: (
    { commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction },
    { oldcls, newcls, subclass }: { oldcls: string; newcls: string; subclass: string }
  ): void => {
    commit(CLASS_REQUEST);
    Axios.post(`ca/move/subclass/${oldcls}/${newcls}/${subclass}`)
      .then(() => {
        commit(CLASS_SUCCESS);
        dispatch(CLASS_REQUEST);
      })
      .catch((err) => {
        commit(CLASS_ERROR, err);
      });
  },
};

const mutations = {
  [CLASS_REQUEST]: (state: { status: string }): void => {
    state.status = 'loading';
  },
  [CLASS_SUCCESS]: (state: { status: string }, resp?: unknown[]): void => {
    state.status = 'success';
    if (!resp) return;
    Vue.set(state, 'classes', resp);
  },
  [CLASS_ERROR]: (state: { status: string }): void => {
    state.status = 'error';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
