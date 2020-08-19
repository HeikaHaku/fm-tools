<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app clipped>
      <v-list>
        <v-list-item link :disabled="!i.link" v-for="(i, index) in nav" :key="index" :to="i.link">
          <v-list-item-action>
            <v-icon>{{ i.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ i.text }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
      <template v-slot:append>
        <v-row justify="center" align="center" class="pb-5 px-auto" no-gutters>
          <small>
            <small>
              <small>FM Tools Version {{ $store.getters.appVersion }}</small>
            </small>
          </small>
        </v-row>
      </template>
    </v-navigation-drawer>

    <v-app-bar app clipped-left>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>
        Fragmented Memories Toolkit —
        <v-slide-x-transition>
          <span>{{ currentTitle }}</span>
        </v-slide-x-transition>
      </v-toolbar-title>

      <v-spacer> </v-spacer>

      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn
            v-bind="attrs"
            v-on="on"
            text
            v-if="$store.getters.isAuthenticated && characters && characters.length > 0"
            :title="activeCharacter ? 'Select Character' : ''"
          >
            <v-icon left>{{
              activeCharacter ? (activeCharacter.partners.length > 0 ? 'mdi-account-multiple' : 'mdi-account') : 'mdi-account-multiple-outline'
            }}</v-icon>
            {{ activeCharacter ? activeCharacter.name.first + (activeCharacter.name.last ? ' ' + activeCharacter.name.last : '') : 'Select Character' }}
          </v-btn>
          <v-btn @click="show_new_character = true" v-bind="attrs" v-on="on" text v-else-if="$store.getters.isAuthenticated">
            <v-icon left>mdi-account-multiple-plus</v-icon>
            New Character
          </v-btn>
        </template>
        <v-list v-if="$store.getters.isAuthenticated && characters && characters.length > 0">
          <v-list-item
            link
            v-for="(character, index) in characters"
            :key="index"
            :title="isActive(character) ? 'Unselect This Character' : 'Select This Character'"
            @click="isActive(character) ? setCharacter(null) : setCharacter(character)"
          >
            <v-list-item-title>{{ character.name.first + (character.name.last ? ' ' + character.name.last : '') }}</v-list-item-title>
            <v-list-item-action>
              <v-icon>{{ character.partners.length > 0 ? 'mdi-account-multiple' : 'mdi-account' }}</v-icon>
            </v-list-item-action>
          </v-list-item>
          <v-list-item link @click="show_new_character = true">
            <v-list-item-title>
              New Character
            </v-list-item-title>
            <v-list-item-action>
              <v-icon>mdi-account-multiple-plus</v-icon>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </v-menu>

      <v-menu offset-y>
        <template v-slot:activator="{ on, attrs }">
          <v-btn v-bind="attrs" v-on="on" text>
            <v-icon left>mdi-account-circle</v-icon>
            Account
          </v-btn>
        </template>
        <v-list>
          <v-list-item v-for="(item, index) in account" :key="index" :to="item.link" @click="item.text === 'Sign Out' ? logout() : ''">
            <v-list-item-title>
              <v-icon left>{{ item.icon }}</v-icon>
              {{ item.text }}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main>
      <v-btn v-if="cart.length > 0" absolute fab top right color="primary" @click="show_cart = true" class="mt-10">
        <v-badge bordered bottom color="red" :content="cartSize"><v-icon>mdi-cart</v-icon></v-badge>
      </v-btn>
      <Cart v-if="show_cart && $store.getters.isAuthenticated" @closed="show_cart = false"></Cart>
      <Character v-if="show_new_character" @closed="show_new_character = false"></Character>
      <v-overlay :value="loading">
        <v-progress-circular indeterminate size="64"></v-progress-circular>
      </v-overlay>
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <router-view style="height: 100%;"></router-view>
      </transition>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { Component, Vue, Watch } from 'vue-property-decorator';
import { NAV, ACCOUNT, ROLE } from '@/models/nav';
import Cart from '@/components/shop/Cart.vue';
import Character from '@/components/account/Character.vue';
import axios from 'axios';
import { AUTH_LOGOUT } from './store/actions/auth';
import { USER_REQUEST } from './store/actions/user';
import { CHECK_VERSION } from './store/actions/version';
import { SET_ACTIVE_CHARACTER } from './store/actions/characters';
const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';

@Component({ components: { Cart, Character } })
export default class App extends Vue {
  name = 'App';

  drawer = null;
  show_cart = false;
  show_new_character = false;

  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';
  currentTitle = this.nav.find((u) => u.link === this.$route.path)?.title || this.nav.find((u) => u.link === this.$route.path)?.text || '';

  get nav(): { icon: string; text: string; link?: string; title?: string; auth?: number | undefined }[] {
    return NAV.filter((a) => {
      return a.auth ? this.auth(a) : true;
    });
  }

  get account(): {
    icon: string;
    text: string;
    link?: string;
    auth?: boolean;
  }[] {
    return ACCOUNT.filter((a) => {
      return a.auth ? this.$store.getters.isAuthenticated : !this.$store.getters.isAuthenticated;
    });
  }

  get loading(): boolean {
    return (
      (this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated) ||
      this.$store.getters.getShopStatus === 'loading' ||
      this.$store.getters.getAdminStatus === 'loading' ||
      this.$store.getters.getClassStatus === 'loading' ||
      this.$store.getters.getFormulaStatus === 'loading' ||
      this.$store.getters.getPLStatus === 'loading'
    );
  }

  get characters(): unknown[] {
    return this.$store.getters.getCharacters;
  }

  get activeCharacter(): unknown {
    return this.$store.getters.getCharacter;
  }

  @Watch('$route.path')
  onPathChange(value: string): void {
    let el = this.nav.find((u) => u.link === value) || {
      text: '',
      title: '',
    };
    this.currentTitle = el.title || el.text || this.$route.name || this.$route.path;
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

  auth(link: { icon: string; text: string; link?: string; title?: string; auth?: number | undefined }): boolean {
    if (!link.auth) return true;
    if (!this.$store.getters.isAuthenticated) return false;
    let role = this.$store.getters.getProfile.role;
    if (!role) return false;
    role = ROLE[role];
    return role >= link.auth;
  }

  mounted(): void {
    if (this.$store.getters.isAuthenticated) this.$store.dispatch(USER_REQUEST);
    this.$store.dispatch(CHECK_VERSION);
    //console.log(this.$store.getters.getCharacters);
  }

  get cart(): {
    name: string;
    description: string;
    price: {
      base: number;
      adjusted: {
        price: number;
        quantity: number;
      }[];
      currency: string;
    };
    image?: string;
    type: string;
    restriction?: string;
  }[] {
    return this.$store.getters.getCart;
  }

  get cartSize(): number {
    return this.cart.length;
  }

  print(...item: unknown[]): void {
    console.log(...item);
  }

  setCharacter(character: unknown): void {
    this.$store.commit(SET_ACTIVE_CHARACTER, character);
  }

  isActive(character: { _id: unknown }): boolean {
    if (this.activeCharacter) return (this.activeCharacter as { _id: unknown })._id === character._id;
    return false;
  }
}
</script>

<style lang="scss">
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

.ps {
  height: 100%;
  max-width: 100%;
}
</style>
