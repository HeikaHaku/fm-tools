import { default as Axios } from 'axios';
import { NEW_CHARACTER, SET_ACTIVE_CHARACTER, SET_EDIT_CHARACTER } from '../actions/characters';
import Vue from 'vue';
import { USER_REQUEST, USER_SUCCESS, USER_ERROR } from '../actions/user';

const state = {
  status: '',
  character: null,
  editCharacter: null,
};

const getters = {
  getCharacter: (state: { character: unknown }): unknown => state.character,
  getEditCharacter: (state: { editCharacter: unknown }): unknown => state.editCharacter,
};

const actions = {
  [NEW_CHARACTER]: ({ commit, dispatch }: { commit: CallableFunction; dispatch: CallableFunction }, character: unknown): void => {
    commit(USER_REQUEST);
    Axios.post('characters/new/character', character)
      .then(() => {
        commit(USER_SUCCESS);
        dispatch(USER_REQUEST);
      })
      .catch((err) => {
        commit(USER_ERROR, err);
      });
  },
};

const mutations = {
  [SET_ACTIVE_CHARACTER]: (state: { character: string }, character: unknown): void => {
    Vue.set(state, 'character', character);
  },
  [SET_EDIT_CHARACTER]: (state: { character: string }, character: unknown): void => {
    Vue.set(state, 'editCharacter', character);
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
