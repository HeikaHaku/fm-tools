import { CHECK_VERSION } from '../actions/version';

const state = {
  packageVersion: process.env.PACKAGE_VERSION || '0.0.0',
};

const getters = {
  appVersion: (state: { packageVersion: string }): string => state.packageVersion,
};

const actions = {
  [CHECK_VERSION]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): void => {
    commit(CHECK_VERSION);
  },
};

const mutations = {
  [CHECK_VERSION]: (state: { packageVersion: string }): void => {
    state.packageVersion = process.env.PACKAGE_VERSION || '0.0.0';
  },
};

export default {
  state,
  getters,
  actions,
  mutations,
};
