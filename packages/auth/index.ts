export * from './src/components';

import { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: async () => (await import('@fm-tools/auth')).FMLogin,
    meta: { transitionName: 'slide', noAuth: true },
  },
];
