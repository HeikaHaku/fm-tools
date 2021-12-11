import { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/admin',
    component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).Admin,
    meta: { transitionName: 'slide', requiresRole: 'Staff' },
    children: [
      {
        path: '',
        name: 'Admin CP',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminHome,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
      {
        path: 'members',
        name: 'Edit Members',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminMembers,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
      {
        path: 'formulas',
        name: 'Edit Formulas',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminFormulas,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
      {
        path: 'power-levels',
        name: 'Edit Power Levels',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminPowerLevels,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
      {
        path: 'classes',
        name: 'Edit Classes',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminClasses,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
      {
        path: 'shops',
        name: 'Edit Shops',
        component: async () => (await import(/* webpackChunkName: "admin" */ '@fm-tools/admin')).AdminShops,
        meta: { transitionName: 'slide', requiresRole: 'Staff' },
      },
    ],
  },
];
