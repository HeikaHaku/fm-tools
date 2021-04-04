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
      <v-btn @click="show_new_character = true" text v-if="isAuthenticated"><v-icon left>mdi-account-plus</v-icon>New Character</v-btn>

      <CharacterSelect v-if="isAuthenticated && characters !== undefined && characters.length > 0"></CharacterSelect>

      <AccountNav></AccountNav>
    </v-app-bar>

    <v-main style="background: #2d2d2d">
      <v-btn v-if="cart.length > 0" absolute fab top right color="primary" @click="show_cart = true" class="mt-10">
        <v-badge bordered bottom color="red" :content="cartSize"><v-icon>mdi-cart</v-icon></v-badge>
      </v-btn>
      <Cart v-if="show_cart && $store.getters.isAuthenticated" @closed="show_cart = false"></Cart>
      <NewCharacter v-if="show_new_character" @closed="show_new_character = false"></NewCharacter>
      <v-overlay :value="loading">
        <v-progress-circular indeterminate size="64"></v-progress-circular>
      </v-overlay>
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <router-view style="height: 100%"></router-view>
      </transition>
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { getUtils } from '@/composables/utils';
import { getStoreUtils } from '@/composables/store';
import { getTransitions } from '@/composables/transitions';
import axios from 'axios';
import { AUTH_LOGOUT } from './store/actions/auth';
import { CHANGE_STATE } from './store';
import { USER_REQUEST } from './store/actions/user';
import { CHECK_VERSION } from './store/actions/version';
import Cart from '@/components/shop/Cart.vue';
import NewCharacter from '@/components/account/NewCharacter.vue';
import CharacterSelect from '@/components/nav/CharacterSelect.vue';
import AccountNav from '@/components/nav/AccountNav.vue';

export default defineComponent({
  components: {
    Cart,
    NewCharacter,
    CharacterSelect,
    AccountNav,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const store = useStore();

    const { nav, auth, account, logout, print } = getUtils();
    const { loading, characters, activeCharacter, cart, cartSize, setCharacter, isActive, isAuthenticated } = getStoreUtils();

    const currentTitle = ref(nav.value.find((u) => u.link === route.path)?.title || nav.value.find((u) => u.link === route.path)?.text || '');

    watch(
      () => route.path,
      (value) => {
        let el = nav.value.find((u) => u.link === value) || { text: '', title: '' };
        currentTitle.value = el.title || el.text || route.name?.toString() || route.path;
      }
    );

    const { transitionName, transitionMode, transitionEnterActiveClass, beforeEach } = getTransitions();

    router.beforeEach(beforeEach);

    /*router.beforeEach((to, from, next) => {
      let name: string | null = (to.meta.transitionName as string) || (from.meta.transitionName as string) || transitionName.value;

      if (name === 'slide') {
        const toDepth = to.path.split('/').length;
        const fromDepth = from.path.split('/').length;
        name = toDepth < fromDepth ? 'slide-right' : 'slide-left';
      }

      transitionEnterActiveClass.value = `${name}-enter-active`;

      if (to.meta.transitionName === 'zoom') {
        transitionMode.value = 'in-out';
        transitionEnterActiveClass.value = 'zoom-enter-active';
        // Disable scrolling in the background.
        document.body.style.overflow = 'hidden';
      }

      if (from.meta.transitionName === 'zoom') {
        transitionMode.value = null;
        transitionEnterActiveClass.value = null;
        // Enable scrolling again.
        document.body.style.overflow = '';
      }

      transitionName.value = name;
      next();
    });*/

    axios.interceptors.response.use(undefined, (err) => {
      return new Promise(() => {
        if (err.status === 401 && err.config && !err.config.__isRetryRequest) {
          store.dispatch(AUTH_LOGOUT);
          router.push('/login');
        }
        throw err;
      });
    });

    onMounted(() => {
      store.commit(CHANGE_STATE);
      if (store.getters.isAuthenticated) store.dispatch(USER_REQUEST);
      store.dispatch(CHECK_VERSION);
    });

    return {
      name: 'App',
      drawer: ref(null),
      show_cart: ref(false),
      show_new_character: ref(false),

      transitionName,
      transitionMode,
      transitionEnterActiveClass,

      nav,
      currentTitle,
      account,
      auth,
      logout,
      characters,
      activeCharacter,
      loading,

      cart,
      cartSize,

      print,
      setCharacter,
      isActive,
      isAuthenticated,
    };
  },
});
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