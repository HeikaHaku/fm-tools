import { createRouter, createWebHistory, RouteLocationNormalized, RouteRecordRaw } from 'vue-router';
import store from '../store';
import { ROLE } from '@/models/nav';
import { SET_EDIT_CHARACTER, SET_EDIT_PARTNER } from '@/store/actions/characters';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/components/Home.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/charapp',
    name: 'Character App Maker',
    component: () => import('@/components/charapp/CharApp.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/epcalc',
    name: 'EP Calc',
    component: () => import('@/components/epcalc/EPCalc.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/components/auth/Login.vue'),
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/components/auth/Register.vue'),
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/reset/password',
    name: 'Reset Password',
    component: () => import('@/components/auth/ResetPassword.vue'),
    meta: { transitionName: 'slide', noAuth: true },
  },
  {
    path: '/change/email',
    name: 'Change Email',
    component: () => import('@/components/auth/ChangeEmail.vue'),
    meta: { transitionName: 'slide', auth: true },
  },
  {
    path: '/shop',
    name: 'Shop',
    component: () => import('@/components/shop/Shop.vue'),
    meta: { transitionName: 'slide', requiresRole: 'Staff' },
  },
  {
    path: '/admin',
    component: () => import('@/components/admin/Admin.vue'),
    children: [
      {
        path: '',
        name: 'Admin',
        component: () => import('@/components/admin/Home.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'members',
        name: 'Edit Member',
        component: () => import('@/components/admin/Members.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'audits',
        name: 'Audit Log',
        component: () => import('@/components/admin/Audit.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'formulas',
        name: 'Edit Formulas',
        component: () => import('@/components/admin/Formulas.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'power-levels',
        name: 'Edit Power Levels',
        component: () => import('@/components/admin/PowerLevels.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'classes',
        name: 'Edit Classes',
        component: () => import('@/components/admin/Classes.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'shops',
        name: 'Edit Shops',
        component: () => import('@/components/admin/Shops.vue'),
        meta: { transitionName: 'slide' },
      },
    ],
    meta: { transitionName: 'slide', requiresRole: 'Staff' },
  },
  {
    path: '/profile',
    component: () => import('@/components/account/Profile.vue'),
    meta: { transitionName: 'slide', requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Profile',
        component: () => import('@/components/account/Account.vue'),
        meta: { transitionName: 'slide' },
      },
      {
        path: 'character',
        name: 'My Characters',
        component: () => import('@/components/account/Character.vue'),
        meta: { transitionName: 'slide' },
        props: true,
      },
      {
        path: 'partner',
        name: 'My Partners',
        component: () => import('@/components/account/Partner.vue'),
        meta: { transitionName: 'slide', requiresEditChar: true },
      },
    ],
  },
  //{
  //path: '/about',
  //name: 'About',
  // route level code-splitting
  // this generates a separate chunk (about.[hash].js) for this route
  // which is lazy-loaded when the route is visited.
  //component: () =>
  //import(/* webpackChunkName: "about" */ '../views/About.vue'),
  //},
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to: RouteLocationNormalized, from: RouteLocationNormalized, next: CallableFunction) => {
  if ((from.name === 'My Characters' && to.name !== 'My Partners') || (from.name === 'My Partners' && to.name !== 'My Characters'))
    store.commit(SET_EDIT_CHARACTER, null);
  if (from.name === 'My Partners') store.commit(SET_EDIT_PARTNER, null);
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!store.getters.isAuthenticated) {
      next({
        path: '/login',
        query: { redirect: to.fullPath },
      });
    } else {
      next();
    }
  }
  if (to.matched.some((record) => record.meta.noAuth)) {
    if (store.getters.isAuthenticated) {
      next({
        path: '/',
      });
    } else {
      next();
    }
  }
  if (to.matched.some((record) => record.meta.requiresRole)) {
    if (!store.getters.isAuthenticated || !store.getters.getProfile.role || ROLE[store.getters.getProfile.role] < ROLE[to.meta.requiresRole as any]) {
      next({
        path: '/login',
        query: { redirect: to.fullPath },
      });
    } else {
      next();
    }
  }

  if (to.matched.some((record) => record.meta.requiresEditChar)) {
    if (!store.getters.getEditCharacter)
      next({
        path: '/profile',
      });
    else next();
  }

  next();
});

export default router;
