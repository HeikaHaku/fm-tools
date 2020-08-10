import Vue from 'vue';
import VueRouter, { RouteConfig } from 'vue-router';

Vue.use(VueRouter);

const routes: Array<RouteConfig> = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/charapp',
    name: 'Character App Maker',
    component: () => import('@/views/CharApp.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/epcalc',
    name: 'EP Calc',
    component: () => import('@/views/EPCalc.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Register.vue'),
    meta: { transitionName: 'slide' },
  },
  {
    path: '/shop',
    name: 'Shop',
    component: () => import('@/views/Shop.vue'),
    meta: { transitionName: 'slide' },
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

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
});

export default router;
