<template>
  <div class="inventory" style="height: 100%; width: 100%">
    <v-navigation-drawer v-model="drawer" absolute clipped width="auto" ref="itemNav">
      <perfect-scrollbar>
        <v-list dense v-for="(category, index) in inventory" :key="index">
          <v-list-item v-if="category.category !== 'Uncategorized'">
            <v-list-item-content>
              <v-list-item-title>
                {{ category.name }}
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
          <v-list-item
            link
            v-for="(i, index) in category.items"
            :key="index"
            @click="
              item.name === i.name ? (item = { name: '', description: '', price: 0, limit: 0, restriction: '' }) : (item = { ...i });
              num = 1;
            "
            :class="(category.name === 'Uncategorized' ? '' : 'pl-4 ') + (item === i ? 'v-list-item--active primary--text' : '')"
          >
            <v-list-item-content>
              <v-list-item-title>{{ i.name }}</v-list-item-title>
            </v-list-item-content>
            <v-list-item-action>
              <v-icon dense right>{{ item.name === i.name ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
            </v-list-item-action>
          </v-list-item>
          <!--v-list-item
            link
            v-for="(i, index) in inventory"
            :key="index"
            @click="
              item.name === i.name ? (item = { name: '', description: '', price: 0, limit: 0, restriction: '' }) : (item = { ...i });
              num = 1;
            "
            :class="item === i ? 'v-list-item--active primary--text' : ''"
          >
            <v-list-item-content>
              <v-list-item-title>{{ i.name }}</v-list-item-title>
            </v-list-item-content>
            <v-list-item-action>
              <v-icon dense right>{{ item.name === i.name ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
            </v-list-item-action>
          </v-list-item-->
        </v-list>
      </perfect-scrollbar>
    </v-navigation-drawer>

    <v-main class="pt-0 shop-inventory" :style="'height: 100%; --padding-left: ' + width + 'px;'">
      <transition :name="transitionName" :mode="transitionMode" :enter-active-class="transitionEnterActiveClass">
        <v-container fluid fill-height>
          <v-row justify="center" align="center" v-if="item.name">
            <v-col cols="9" class="pa-10">
              <v-card class="pa-10">
                <v-text-field readonly :value="item.name" label="Name" class="centered-input"></v-text-field>
                <!--v-textarea
                  rows="100"
                  :key="item.description"
                  auto-grow
                  v-if="item.description"
                  readonly
                  :value="item.description"
                  label="Description"
                  class="centered-input"
                ></v-textarea-->
                <div class="description-wrapper" style="position: relative" v-if="item.description">
                  <label
                    for="description"
                    class="v-label v-label--active theme--dark mb-4 no-select"
                    style="left: 0px; right: auto; position: absolute; transform: translate(-10px, -18px) scale(0.75); pointer-events: none"
                  >
                    Description
                  </label>
                  <quill-editor
                    id="description"
                    class="pa-0 my-2"
                    v-model="item.description"
                    ref="descriptionQuill"
                    disabled
                    :options="editorOptions"
                  ></quill-editor>
                  <v-divider style="border-color: rgba(255, 255, 255, 0.7)" class="mb-4"></v-divider>
                </div>
                <v-text-field
                  readonly
                  :value="getPrice(num, item.price, currency, item.veteran)"
                  label="Price"
                  :hint="item.veteran && me.veteran ? `${item.price} each without Veteran Discount` : ''"
                  :persistent-hint="item.veteran && me.veteran"
                  class="centered-input"
                ></v-text-field>
                <v-text-field
                  class="no-counter shrink"
                  placeholder="1"
                  type="number"
                  min="1"
                  max="999"
                  v-model="num"
                  dense
                  style="margin-top: 0.6em"
                  @change="check"
                >
                  <template slot="prepend">
                    <v-btn
                      :disabled="!$store.getters.isAuthenticated || limit(item, num)"
                      color="secondary"
                      small
                      style="margin-bottom: 0.1em; margin-top: -0.2em"
                      @click="addToCart(item, num)"
                    >
                      Add To Cart
                    </v-btn>
                  </template>
                </v-text-field>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </transition>
    </v-main>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from 'vue-property-decorator';

import axios from 'axios';
import { AUTH_LOGOUT } from '@/store/actions/auth';
import { ADD_TO_CART } from '@/store/actions/cart';
const DEFAULT_TRANSITION = 'fade';
const DEFAULT_TRANSITION_MODE = 'out-in';

@Component
export default class ShopInventory extends Vue {
  drawer = null;
  transitionName: string | null = DEFAULT_TRANSITION;
  transitionMode: string | null = DEFAULT_TRANSITION_MODE;
  transitionEnterActiveClass: string | null = '';

  width = 0;

  editorOptions = {
    readOnly: true,
    modules: {
      toolbar: false,
    },
    theme: 'bubble',
  };

  @Prop() currency!: string;
  @Prop() inventory!: {
    category: string;
    items: {
      name: string;
      description: string;
      price: number;
      limit: number;
      restriction: string;
    }[];
  }[];
  item: {
    name: string;
    description: string;
    price: number;
    limit: number;
    restriction: string;
  } = { name: '', description: '', price: 0, limit: 0, restriction: '' };
  num = 1;

  get loading(): boolean {
    return this.$store.getters.authStatus === 'loading' && !this.$store.getters.isAuthenticated;
  }

  check(): void {
    this.num =
      this.num < 1
        ? 1
        : this.num > this.item.limit
        ? this.item.limit == 0
          ? this.num > 999
            ? 999
            : this.num
          : this.item.limit
        : this.num > 999
        ? 999
        : this.num;
    if (typeof this.num === 'string') this.num = parseInt(this.num);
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

  @Watch('inventory')
  @Watch('drawer')
  onInventoryChange(): void {
    this.item = { name: '', description: '', price: 0, limit: 0, restriction: '' };
  }

  getPrice(num: number, price: number, currency: string, veteran: boolean): string {
    return veteran && this.me.veteran
      ? num > 1
        ? `${Math.round(price * num * 0.8)} ${currency} ( ${Math.round(price * 0.8)} each )`
        : `${Math.round(price * 0.8)} ${currency}`
      : num > 1
      ? `${price * num} ${currency} ( ${price} each )`
      : `${price} ${currency}`;
  }

  addToCart(item: { name: string; description: string; price: number; limit: number; restriction: string; veteran: boolean }, num: number): void {
    const price = item.veteran && this.me.veteran ? Math.round(item.price * 0.8) : item.price;
    let cItem = {
      name: item.name,
      description: item.description,
      price: {
        base: item.price,
        adjusted: { quantity: num, paid: price },
        currency: this.currency,
      },
      type: 'Misc',
      limit: item.limit,
      restriction: item.restriction,
      veteran: item.veteran,
    };
    this.$store.commit(ADD_TO_CART, cItem);
  }

  get me(): { veteran: boolean; inventory: { name: string; price: { adjusted: { quantity: number }[] } }[] } {
    return this.$store.getters.getCharacter;
  }

  @Watch('item')
  setWidth(): void {
    this.width = (this.$refs.itemNav as Vue)?.$el.clientWidth || 0;
  }

  limit(item: { name: string; limit: number }, num: number): boolean {
    for (const i of this.me.inventory) {
      let total = 0;
      if (item.name === i.name) {
        for (const p of i.price.adjusted) {
          total += p.quantity;
        }
        return total + num >= (item.limit || (item.name === 'Energy Point' ? 9999999999 : 999));
      }
    }
    return false;
  }
}
</script>

<style lang="scss">
.centered-inputinput,
.centered-input label {
  text-align: center !important;
}

.no-counter input::-webkit-outer-spin-button,
.no-counter input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

#description .ql-editor {
  padding: 1px;
}

.v-main.shop-inventory {
  padding-left: 0px !important;

  .v-main__wrap {
    padding-left: var(--padding-left) !important;
  }
}

.no-select {
  /* Keyword values */
  user-select: none;

  /* Mozilla-specific values */
  -moz-user-select: none;

  /* WebKit-specific values */
  -webkit-user-select: none;

  /* Microsoft-specific values */
  -ms-user-select: none;
}
</style>
