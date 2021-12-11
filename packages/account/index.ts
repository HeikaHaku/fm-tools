import { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/profile',
    component: async () => (await import(/* webpackChunkName: "account" */ '@fm-tools/account')).FMProfile,
    meta: { transitionName: 'slide', requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Profile',
        component: async () => (await import(/* webpackChunkName: "account" */ '@fm-tools/account')).FMAccount,
        meta: { transitionName: 'slide', requiresAuth: true },
      },
      {
        path: 'character',
        name: 'My Characters',
        component: async () => (await import(/* webpackChunkName: "account" */ '@fm-tools/account')).AccountCharacters,
        meta: { transitionName: 'slide', requiresAuth: true },
      },
      {
        path: 'partner',
        name: 'My Partners',
        component: async () => (await import(/* webpackChunkName: "account" */ '@fm-tools/account')).AccountPartners,
        meta: { transitionName: 'slide', requiresAuth: true },
      },
    ],
  },
];
