import { defineStore } from 'pinia';
import { computed, Ref, ref } from 'vue';
import { default as packageJson } from '../../../package.json';

type State = 'SUCCESS' | 'LOADING' | 'ERROR' | undefined;

export const useRootStore = defineStore('root', () => {
    const status: Ref<State> = ref(undefined);
    const version = computed(() => packageJson.version || '0.0.0');

    function changeState(state: State) {
        status.value = state;
    }

    return {
        status,
        version,
        changeState,
    };
});

export const SUCCESS = 'SUCCESS';
export const LOADING = 'LOADING';
export const ERROR = 'ERROR';

/**
 * export default {
  state: () => ({
    packageVersion: packageJson.version || '0.0.0',
  }),

  getters: {
    appVersion: (state: { packageVersion: string }): string => state.packageVersion,
  },

  actions: {
    [CHECK_VERSION]: ({ commit }: { commit: CallableFunction; dispatch: CallableFunction }): void => commit(CHECK_VERSION),
  },

  mutations: {
    [CHECK_VERSION]: (state: { packageVersion: string }) => (state.packageVersion = packageJson.version || '0.0.0'),
  },
};

 */