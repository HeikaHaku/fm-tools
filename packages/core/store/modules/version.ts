import { CHECK_VERSION } from '../actions';
import * as packageJson from '../../../../package.json';

export default {
  state: () => ({
    packageVersion: process.env.VUE_APP_PACKAGE_VERSION || process.env.VITE_PACKAGE_VERSION || '0.0.0',
  }),

  getters: {
    appVersion: (state: { packageVersion: string }): string => state.packageVersion,
  },

  actions: {
    [CHECK_VERSION]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): void => commit(CHECK_VERSION),
  },

  mutations: {
    [CHECK_VERSION]: (state: { packageVersion: string }) =>
      (state.packageVersion = packageJson.version || process.env.VUE_APP_PACKAGE_VERSION || process.env.VITE_PACKAGE_VERSION || '0.0.0'),
  },
};
