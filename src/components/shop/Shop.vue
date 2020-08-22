<template>
  <div class="shop" style="width: 100%; height: 100%;">
    <v-navigation-drawer v-model="drawer" clipped absolute v-if="character">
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
              <v-icon dense right>{{ inventory === i.inventory ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </perfect-scrollbar>
    </v-navigation-drawer>

    <v-main style="padding: 0px 0px 0px 256px; height: 100%; background: #2d2d2d;">
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <ShopInventory :inventory="inventory" :currency="currency" v-if="inventory"></ShopInventory>
      </transition>
    </v-main>

    <v-dialog v-model="dialog.show" width="400">
      <v-card>
        <v-card-title class="headline lighten-2" primary-title>
          Select Character
        </v-card-title>
        <v-card-text>
          <v-row align="center" justify="center">
            Please Select a Character to Enter the Shopping District.
            <v-select
              class="px-8 mt-6"
              v-model="selectedCharacter"
              :items="characters"
              :hint="`${selectedCharacter.name.first}${selectedCharacter.name.last ? ' ' + selectedCharacter.name.last : ''}`"
              item-text="name.first"
              placeholder="Select a Character"
              label="Select a Character"
              return-object
            ></v-select>
          </v-row>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" :disabled="!selectedCharacter.name.first" text @click="setCharacter()">
            Select
          </v-btn>
          <v-btn
            text
            @click="
              dialog.show = false;
              $router.push('/');
            "
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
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
import { SHOP_REQUEST } from '@/store/actions/shops';
import { SET_ACTIVE_CHARACTER } from '@/store/actions/characters';

@Component({ components: { ShopInventory } })
export default class Shop extends Vue {
  drawer = null;
  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';

  dialog = { show: false };
  selectedCharacter = { name: { first: '', last: '' } };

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

  mounted(): void {
    if (!this.character) this.dialog.show = true;
    else this.$store.dispatch(SHOP_REQUEST);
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

  get character(): unknown {
    return this.$store.getters.getCharacter;
  }

  get characters(): unknown[] {
    return this.$store.getters.getCharacters;
  }

  setCharacter(): void {
    this.$store.dispatch(SHOP_REQUEST);
    this.$store.commit(SET_ACTIVE_CHARACTER, this.selectedCharacter);
    this.dialog.show = false;
  }
}
</script>

<style lang="scss" scoped></style>
