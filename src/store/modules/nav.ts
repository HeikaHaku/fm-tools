import { TO_INVENTORY } from '../actions/nav';

const state = {
  status: '',
  profileTab: '',
};

const getters = {
  getProfileTab: (state: { profileTab: string }): string => state.profileTab,
};

const actions = {};

const mutations = {
  [TO_INVENTORY]: (state: { profileTab: string }, tab?: string): void => {
    state.profileTab = tab ?? 'tab-Info';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
