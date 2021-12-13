import { RouteRecordRaw } from 'vue-router';
export * from './src/components';

export const routes: Array<RouteRecordRaw> = [
  {
    path: '/shop',
    name: 'Shop',
    component: async () => (await import('@fm-tools/shop')).FMShop,
    meta: { transitionName: 'slide', requiresRole: 'Staff' },
  },
];
