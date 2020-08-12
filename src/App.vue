<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app clipped>
      <v-list dense>
        <v-list-item link v-for="(i, index) in nav" :key="index" :to="i.link">
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app clipped-left>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>
        Fragmented Memories —
        <v-slide-x-transition>
          <span>{{ currentTitle }}</span>
        </v-slide-x-transition>
      </v-toolbar-title>

      <v-spacer> </v-spacer>

      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn v-bind="attrs" v-on="on" text>
            <v-icon left>mdi-account-circle</v-icon>
            Account
          </v-btn>
        </template>
        <v-list>
          <v-list-item v-for="(item, index) in accountNav()" :key="index" :to="item.link" @click="item.text === 'Sign Out' ? logout() : ''">
            <v-list-item-title>
              <v-icon left>{{ item.icon }}</v-icon>
              {{ item.text }}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main>
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <router-view style="height: 100%;"></router-view>
      </transition>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { Component, Vue, Watch } from 'vue-property-decorator';
import NAV from '@/models/nav';
import axios from 'axios';
import { AUTH_LOGOUT } from './store/actions/auth';
const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';

@Component
export default class App extends Vue {
  name = 'App';

  drawer = null;
  nav: { icon: string; text: string; link?: string; title?: string }[] = NAV;
  account: { icon: string; text: string; link?: string; auth?: boolean }[] = [
    { icon: 'mdi-account-key', text: 'Login', link: '/login' },
    {
      icon: 'mdi-account-plus',
      text: 'Register',
      link: '/register',
    },
    {
      icon: 'mdi-account',
      text: 'Profile',
      link: '/profile',
      auth: true,
    },
    {
      icon: 'mdi-account-off',
      text: 'Sign Out',
      link: '#',
      auth: true,
    },
  ];
  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';
  currentTitle = this.nav.find((u) => u.link === this.$route.path)?.title || this.nav.find((u) => u.link === this.$route.path)?.text || '';
  accountNav(): {
    icon: string;
    text: string;
    link?: string;
    auth?: boolean;
  }[] {
    return this.account.filter((a) => {
      return a.auth ? this.$store.getters.isAuthenticated : !this.$store.getters.isAuthenticated;
    });
  }

  @Watch('$route.path')
  onPathChange(value: string): void {
    let el = this.nav.find((u) => u.link === value) || {
      text: '',
      title: '',
    };
    this.currentTitle = el.title || el.text;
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

  /*logout(): void {
    localStorage.removeItem('jwt');
    console.log(this.accountNav());
    this.$router.push('/login');
  }*/

  logout(): void {
    this.$store.dispatch(AUTH_LOGOUT).then(() => {
      this.$swal('Success', 'You have been logged out successfully.', 'success').then(() => {
        this.$router.push('/login');
      });
    });
  }
}
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
  transition-duration: 0.3s;
  transition-property: opacity;
  transition-timing-function: ease;
}

.fade-enter,
.fade-leave-active {
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition-duration: 0.5s;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.55, 0, 0.1, 1);
  overflow: hidden;
}

.slide-left-enter,
.slide-right-leave-active {
  opacity: 0;
  transform: translate(2em, 0);
}

.slide-left-leave-active,
.slide-right-enter {
  opacity: 0;
  transform: translate(-2em, 0);
}

.zoom-enter-active,
.zoom-leave-active {
  animation-duration: 0.5s;
  animation-fill-mode: both;
  animation-name: zoom;
}

.zoom-leave-active {
  animation-direction: reverse;
}

@keyframes zoom {
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  100% {
    opacity: 1;
  }
}

/* Enter and leave animations can use different */
/* durations and timing functions.              */
.slide-fade-enter-active {
  transition: all 0.3s ease;
}
.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter, .slide-fade-leave-to
/* .slide-fade-leave-active below version 2.1.8 */ {
  transform: translateX(10px);
  opacity: 0;
}
</style>
