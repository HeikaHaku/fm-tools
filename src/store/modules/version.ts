import { CHECK_VERSION } from '../actions/version';

export default {
  state: () => ({
    packageVersion: process.env.PACKAGE_VERSION || '0.0.0',
  }),

  getters: {
    appVersion: (state: { packageVersion: string }): string => state.packageVersion,
  },

  actions: {
    [CHECK_VERSION]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): void => commit(CHECK_VERSION),
  },

  mutations: {
    [CHECK_VERSION]: (state: { packageVersion: string }): void => (state.packageVersion = process.env.PACKAGE_VERSION || '0.0.0'),
  },
};
