export { CharApp as default } from './src/components';

import { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/charapp',
    name: 'Character App Maker',
    component: async () => await import('@fm-tools/charapp'),
    meta: { transitionName: 'slide' },
  },
];
