import { ref } from 'vue';

const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';
const DEFAULT_TRANSITION_ENTER_ACTIVE_CLASS = '';

export function getTransitions(
  transition: string | null | undefined = DEFAULT_TRANSITION,
  mode: string | null | undefined = DEFAULT_TRANSITION_MODE,
  active: string | null | undefined = DEFAULT_TRANSITION_ENTER_ACTIVE_CLASS
) {
  return {
    transitionName: ref(transition),
    transitionMode: ref(mode),
    transitionEnterActiveClass: ref(active),
  };
}
