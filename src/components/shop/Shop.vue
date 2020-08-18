<template>
  <div class="shop" style="width: 100%; height: 100%;">
    <v-navigation-drawer v-model="drawer" clipped absolute>
      <perfect-scrollbar>
        <v-list dense>
          <v-list-item
            link
            :disabled="i.inventory.length < 1"
            v-for="(i, index) in shops"
            :key="index"
            @click="inventory === i.inventory ? (inventory = []) : ((inventory = i.inventory), (currency = i.currency))"
            :class="inventory === i.inventory ? 'v-list-item--active primary--text' : ''"
          >
            <v-list-item-content>
              <v-list-item-title>{{ i.name }}</v-list-item-title>
            </v-list-item-content>
            <v-list-item-action>
              <v-icon right>{{ inventory === i.inventory ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </perfect-scrollbar>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d;">
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <!--v-row justify="center" v-if="inventory">
          <v-list style="padding: 0px; border-radius: 15px;">
            <span v-for="(item, index) in inventory" :key="index">
              <v-list-item>
                <Item :item="item" mode="shop"></Item>
              </v-list-item>
              <v-divider v-if="index < inventory.length - 1"></v-divider>
            </span>
          </v-list>
        </v-row-->
        <ShopInventory :inventory="inventory" :currency="currency" v-if="inventory"></ShopInventory>
      </transition>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

import axios from 'axios';
import { AUTH_LOGOUT } from '@/store/actions/auth';
//import { ShopModel } from '@/models/shop';
const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';
import ShopInventory from './ShopInventory.vue';

@Component({ components: { ShopInventory } })
export default class Shop extends Vue {
  drawer = null;
  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';

  /*shops: {
    [key: string]: ShopModel[];
  } = require('@/models/shops.json');*/
  inventory: {
    name: string;
    description: string;
    price: number;
    limit: number;
    image: string;
    restriction: string;
  }[] = [];
  currency = '';

  /*item = {
    name: '',
    description: '',
    price: 0,
    limit: 0,
    image: '',
    shop: '',
    restriction: '',
  };*/

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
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

  get shops(): {
    name: string;
    inventory: {
      name: string;
      description: string;
      price: number;
      limit: number;
      image: string;
      restriction: string;
    }[];
    visibility: string;
    currency: string;
    image: string;
  }[] {
    return this.$store.getters.getSortedShops;
  }
}
</script>

<style lang="scss" scoped></style>
