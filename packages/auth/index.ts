export * from './src/components';

import { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: async () => (await import('@fm-tools/auth')).FMLogin,
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/register',
    name: 'register',
    component: async () => (await import('@fm-tools/auth')).FMRegister,
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/reset/password',
    name: 'Reset Password',
    component: async () => (await import('@fm-tools/auth')).ResetPassword,
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/change/email',
    name: 'Change Email',
    component: async () => (await import('@fm-tools/auth')).ChangeEmail,
    meta: { transitionName: 'slide', auth: true },
  },
];
