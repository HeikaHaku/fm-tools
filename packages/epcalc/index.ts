export { EPCalc as default } from './src/components';

import { RouteRecordRaw } from 'vue-router';

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/epcalc',
    name: 'epCalc',
    component: async () => await import('@fm-tools/epcalc'),
    meta: { transitionName: 'slide' },
  },
];
