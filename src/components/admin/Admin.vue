<template>
  <div class="admin">
    <v-navigation-drawer v-model="drawer" absolute clipped>
      <v-list dense>
        <v-list-item link :disabled="!i.link || !auth(i)" v-for="(i, index) in nav" :key="index" :to="i.link ? '/admin' + i.link : i.link">
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d;">
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <router-view style="height: 100%;"></router-view>
      </transition>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { ADMIN_NAV, ROLE } from '@/models/nav';

import axios from 'axios';
import { AUTH_LOGOUT } from '@/store/actions/auth';
const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';

@Component
export default class Admin extends Vue {
  drawer = null;
  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';

  get nav(): { icon: string; text: string; link?: string; auth?: number | undefined }[] {
    return ADMIN_NAV.filter((a) => {
      return a.auth ? this.auth(a) : true;
    });
  }

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
  }

  auth(link: { icon: string; text: string; link?: string; title?: string; auth?: number | undefined }): boolean {
    if (!link.auth) return true;
    if (!this.$store.getters.isAuthenticated) return false;
    let role = this.$store.getters.getProfile.role;
    if (!role) return false;
    role = ROLE[role];
    return role >= link.auth;
  }

  created(): void {
    this.$vuetify.theme.dark = true;
    this.$router.beforeEach((to, from, next) => {
      let transitionName = to.meta.transitionName || from.meta.transitionName || DEFAULT_TRANSITION_MODE;

      if (transitionName === 'slide') {
        const toDepth = to.path.split('/').length;
        const fromDepth = from.path.split('/').length;
        transitionName = toDepth < fromDepth ? 'slide-right' : 'slide-left';
      }

      this.transitionMode = DEFAULT_TRANSITION_MODE;

      this.transitionMode = DEFAULT_TRANSITION_MODE;
      this.transitionEnterActiveClass = `${transitionName}-enter-active`;

      if (to.meta.transitionName === 'zoom') {
        this.transitionMode = 'in-out';
        this.transitionEnterActiveClass = 'zoom-enter-active';
        // Disable scrolling in the background.
        document.body.style.overflow = 'hidden';
      }

      if (from.meta.transitionName === 'zoom') {
        this.transitionMode = null;
        this.transitionEnterActiveClass = null;
        // Enable scrolling again.
        document.body.style.overflow = '';
      }

      this.transitionName = transitionName;

      next();
    });

    axios.interceptors.response.use(undefined, (err) => {
      return new Promise(() => {
        if (err.status === 401 && err.config && !err.config.__isRetryRequest) {
          this.$store.dispatch(AUTH_LOGOUT);
          this.$router.push('/login');
        }
        throw err;
      });
    });
  }
}
</script>

<style lang="scss" scoped></style>
